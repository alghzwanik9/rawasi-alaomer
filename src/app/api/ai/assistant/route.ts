import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { getGeminiClient, isGeminiConfigured, DEFAULT_AI_MODEL, BACKUP_AI_MODELS } from "@/lib/ai/geminiClient";
import { buildSystemInstruction, AI_TOOLS_DECLARATION } from "@/lib/ai/knowledgeBase";
import { getSupabaseAdminClient } from "@/lib/supabase/server";
import { InquiryRecord } from "@/app/api/inquiries/route";
import { SEEDED_INQUIRIES } from "@/data/portalSeed";
import { OFFICIAL_CONTACT } from "@/lib/constants";

// In-memory rate limiting map: sessionId/IP -> { count, expiresAt }
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_REQUESTS_PER_WINDOW = 25;
const rateLimitMap = new Map<string, { count: number; expiresAt: number }>();

function checkRateLimit(key: string): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const entry = rateLimitMap.get(key);

  if (!entry || now > entry.expiresAt) {
    rateLimitMap.set(key, { count: 1, expiresAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true, remaining: MAX_REQUESTS_PER_WINDOW - 1 };
  }

  if (entry.count >= MAX_REQUESTS_PER_WINDOW) {
    return { allowed: false, remaining: 0 };
  }

  entry.count += 1;
  return { allowed: true, remaining: MAX_REQUESTS_PER_WINDOW - entry.count };
}

// Inquiries store file path for offline/fallback persistence
const INQUIRIES_FILE_PATH = path.join(
  process.cwd(),
  "src",
  "data",
  "inquiriesStore.json"
);

function readStoredInquiries(): InquiryRecord[] {
  try {
    if (fs.existsSync(INQUIRIES_FILE_PATH)) {
      const data = fs.readFileSync(INQUIRIES_FILE_PATH, "utf-8");
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (error) {
    console.error("Failed to read inquiries from file:", error);
  }
  return [...SEEDED_INQUIRIES];
}

function writeStoredInquiries(inquiries: InquiryRecord[]) {
  try {
    const dir = path.dirname(INQUIRIES_FILE_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(
      INQUIRIES_FILE_PATH,
      JSON.stringify(inquiries, null, 2),
      "utf-8"
    );
  } catch (error) {
    console.error("Failed to persist inquiries:", error);
  }
}

function refNumber(refId?: string): number {
  return Number(refId?.split("-").pop()) || 0;
}

async function getNextRefNumber(): Promise<number> {
  const local = readStoredInquiries();
  const nums = local.map((i) => refNumber(i.refId));
  const supabase = getSupabaseAdminClient();

  if (supabase) {
    try {
      const { data } = await supabase
        .from("inquiries")
        .select("ref_id")
        .like("ref_id", "RAO-2026-%");
      for (const row of data ?? []) {
        nums.push(refNumber(String(row.ref_id)));
      }
    } catch {
      // Supabase query failed, continue with local numbers
    }
  }

  return Math.max(104, ...nums) + 1;
}

function buildExecutiveWhatsappUrl(params: {
  refId: string;
  contactName: string;
  contactPhone: string;
  entityName?: string;
  sectorName?: string;
  cityName?: string;
  projectSummary?: string;
}): string {
  const message = `السلام عليكم ورحمة الله وبركاته،
أنا العميل: *${params.contactName}*
تواصلت عبر المساعد الذكي لمنصة رواسي العمر وأرغب في متابعة طلبي التنفيذي.

*الرقم المرجعي:* ${params.refId}
*رقم الجوال:* ${params.contactPhone}
${params.entityName ? `*الجهة:* ${params.entityName}\n` : ""}${params.sectorName ? `*القطاع المطلوب:* ${params.sectorName}\n` : ""}${params.cityName ? `*المدينة:* ${params.cityName}\n` : ""}${params.projectSummary ? `*ملخص الاحتياج:* ${params.projectSummary}\n` : ""}
نأمل التنسيق لبدء الدراسة الهندسية وتحديد موعد للنقاش. شكراً لكم.`;

  return OFFICIAL_CONTACT.getWhatsappUrl(message);
}

const SECTOR_NAME_MAP: Record<string, string> = {
  "tech-solutions": "تنفيذ الحلول التقنية والتحول الرقمي",
  "project-execution": "دعم وتنفيذ المشاريع والمبادرات",
  "future-enablers": "التطوير وبناء المعززات المستقبلية",
  "technical-enablement": "التمكين التقني والتشغيلي للجمعيات",
  // Backward-compatible aliases
  "digital-transformation": "تنفيذ الحلول التقنية والتحول الرقمي",
  "association-enablement": "التمكين التقني والتشغيلي للجمعيات",
  tech: "تنفيذ الحلول التقنية والتحول الرقمي",
  operations: "دعم وتنفيذ المشاريع والمبادرات",
  community: "التمكين التقني والتشغيلي للجمعيات",
  general: "استشارة تنفيذية وتقنية",
};

const ENTITY_NAME_MAP: Record<string, string> = {
  charity: "جمعية أهلية",
  waqf: "مؤسسة أهلية أو وقف خيري",
  private: "شركة أو قطاع خاص",
  individual: "فرد / جهة خاصة",
};

async function persistAssistantLead(args: {
  contactName: string;
  contactPhone: string;
  entityType?: string;
  sector?: string;
  cityName?: string;
  projectSummary?: string;
}) {
  const refNum = await getNextRefNumber();
  const refId = `RAO-2026-${refNum}`;
  const sectorKey = args.sector || "tech-solutions";
  const entityKey = args.entityType || "charity";
  const sectorName = SECTOR_NAME_MAP[sectorKey] || "استشارة تنفيذية وتقنية";
  const entityTypeName = ENTITY_NAME_MAP[entityKey] || "جهة غير ربحية أو خاصة";

  const whatsappUrl = buildExecutiveWhatsappUrl({
    refId,
    contactName: args.contactName,
    contactPhone: args.contactPhone,
    entityName: entityTypeName,
    sectorName,
    cityName: args.cityName || OFFICIAL_CONTACT.hqCity,
    projectSummary: args.projectSummary,
  });

  const newRecord: InquiryRecord = {
    id: `inq_ai_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
    refId,
    createdAt: new Date().toISOString(),
    entityType: entityKey,
    entityTypeName,
    entityName: entityTypeName,
    services: [sectorKey],
    serviceNames: [sectorName],
    notes: `[طلب مسجل عبر المساعد الذكي] ${args.projectSummary || "استشارة عبر الدردشة الذكية"}`,
    projectName: args.projectSummary
      ? args.projectSummary.slice(0, 60)
      : `مشروع ${sectorName}`,
    city: args.cityName || OFFICIAL_CONTACT.hqCity,
    budgetRange: "قيد تحديد النطاق",
    timeline: "فوري",
    needType: "تنفيذ تقني وتشغيلي متكامل",
    contactName: args.contactName,
    contactRole: "ممثل الجهة (طلب ذكي)",
    contactPhone: args.contactPhone,
    contactEmail: "ai-lead@rawasialomar.sa",
    meetingPreference: "واتساب / اتصال هاتفي مباشر",
    status: "new",
    whatsappUrl,
  };

  // 1. Try persisting to Supabase
  const supabase = getSupabaseAdminClient();
  if (supabase) {
    try {
      await supabase.from("inquiries").insert({
        ref_id: newRecord.refId,
        entity_type: newRecord.entityType,
        entity_type_name: newRecord.entityTypeName,
        entity_name: newRecord.entityName,
        services: newRecord.services,
        service_names: newRecord.serviceNames,
        notes: newRecord.notes,
        project_name: newRecord.projectName,
        city: newRecord.city,
        budget_range: newRecord.budgetRange,
        timeline: newRecord.timeline,
        need_type: newRecord.needType,
        contact_name: newRecord.contactName,
        contact_role: newRecord.contactRole,
        contact_phone: newRecord.contactPhone,
        contact_email: newRecord.contactEmail,
        meeting_preference: newRecord.meetingPreference,
        status: newRecord.status,
        whatsapp_url: newRecord.whatsappUrl,
      });
    } catch (dbErr) {
      console.warn("Failed to insert AI lead into Supabase:", dbErr);
    }
  }

  // 2. Always persist to local backup store
  const stored = readStoredInquiries();
  stored.unshift(newRecord);
  writeStoredInquiries(stored);

  return {
    refId,
    contactName: args.contactName,
    contactPhone: args.contactPhone,
    whatsappUrl,
    sectorName,
  };
}

/**
 * Smart contextual fallback engine when Gemini API is unconfigured or during temporary outages.
 * Guarantees dynamic, intelligent answers instead of repeating a single static string.
 */
function getSmartFallbackResponse(userPrompt: string): {
  reply: string;
  leadCreated?: {
    refId: string;
    contactName: string;
    contactPhone: string;
    whatsappUrl: string;
  };
  suggestions: string[];
} {
  const p = userPrompt.toLowerCase();

  // 1. Contact / WhatsApp intent
  if (
    p.includes("واتساب") ||
    p.includes("تواصل") ||
    p.includes("اتصال") ||
    p.includes("رقم") ||
    p.includes("هاتف")
  ) {
    const directUrl = OFFICIAL_CONTACT.getWhatsappUrl(
      "السلام عليكم ورحمة الله، تواصلت عبر منصة رواسي العمر وأرغب في استشارة الفريق التنفيذي والتقني بخصوص مشروعي."
    );
    return {
      reply: `يسعدنا تواصلكم المباشر مع **رواسي العمر — الشريك الاستراتيجي والتنفيذي والتقني**
فريقنا متاح لمناقشة الاحتياج المؤهل وخارطة التنفيذ، أو تحديد موعد اجتماع (حضوري في ${OFFICIAL_CONTACT.hqCity} أو عن بُعد).

**رقم الاتصال والواتساب المباشر:**
[${OFFICIAL_CONTACT.display}](${directUrl})

يمكنكم النقر على الزر أدناه للانتقال الفوري إلى المحادثة.`,
      leadCreated: {
        refId: "RAO-DIRECT",
        contactName: "الفريق التنفيذي والتقني",
        contactPhone: OFFICIAL_CONTACT.display,
        whatsappUrl: directUrl,
      },
      suggestions: [
        "تنفيذ الحلول التقنية والتحول الرقمي",
        "دعم وتنفيذ المشاريع والمبادرات",
        "كيف يتم التكامل مع حاضنة الجمعيات؟",
      ],
    };
  }

  // 2. Tech solutions & digital transformation
  if (
    p.includes("تقن") ||
    p.includes("رقمي") ||
    p.includes("منصة") ||
    p.includes("نظام") ||
    p.includes("أتمتة")
  ) {
    return {
      reply: `تقود ركيزة **تنفيذ الحلول التقنية والتحول الرقمي** تصميم وبناء المنصات والأنظمة الرقمية الذكية التي ترفع كفاءة العمل وتسرّع الإنجاز:
- هندسة وبناء المنصات والبوابات الرقمية والأنظمة التشغيلية الذكية.
- أتمتة مسارات العمل والإجراءات وتكامل القنوات والخدمات الإلكترونية.
- تطوير لوحات البيانات ومؤشرات الأداء اللحظية الداعمة لاتخاذ القرار.
- تمكين فرق العمل من التشغيل المستدام بعد الإطلاق.`,
      suggestions: [
        "دعم وتنفيذ المشاريع والمبادرات",
        "التطوير وبناء المعززات المستقبلية",
        "التواصل عبر واتساب",
      ],
    };
  }

  // 3. Incubator integration & association enablement
  if (
    p.includes("حاضنة") ||
    p.includes("جمعية") ||
    p.includes("تأسيس") ||
    p.includes("تأهيل") ||
    p.includes("وقف") ||
    p.includes("أوقاف")
  ) {
    return {
      reply: `تعمل **رواسي العمر** كشريك استراتيجي وتنفيذي وتقني بالتكامل المباشر مع **حاضنة الجمعيات**:
- **حاضنة الجمعيات:** التأسيس، التأهيل، بناء الأساس، وصياغة الاحتياج.
- **رواسي العمر:** تنفيذ الحلول التقنية، دعم وتنفيذ المشاريع، التطوير وبناء المعززات المستقبلية، والتمكين التقني والتشغيلي.

كما طوّرت رواسي العمر منتج **مرجع الجمعيات** المعرفي الرقمي لخدمة منظومة القطاع غير الربحي.`,
      suggestions: [
        "التمكين التقني والتشغيلي للجمعيات",
        "التطوير وبناء المعززات المستقبلية",
        "التواصل عبر واتساب",
      ],
    };
  }

  // 4. Marjea / Digital Knowledge Enabler
  if (
    p.includes("مرجع") ||
    p.includes("معرفي") ||
    p.includes("أدلة") ||
    p.includes("نماذج")
  ) {
    return {
      reply: `منصة **مرجع الجمعيات (/marjea)** هي منتج معرفي رقمي طوّرته رواسي العمر لتمكين منظومة القطاع غير الربحي بأدلة إجرائية منظّمة ونماذج تطبيقية تعزّز سرعة التشغيل وجودة المخرجات بالتكامل مع حاضنة الجمعيات.`,
      suggestions: [
        "كيف يتم التكامل مع حاضنة الجمعيات؟",
        "تنفيذ الحلول التقنية والتحول الرقمي",
        "التواصل عبر واتساب",
      ],
    };
  }

  // 5. Future enablers & projects execution
  if (
    p.includes("مشروع") ||
    p.includes("مبادرة") ||
    p.includes("معزز") ||
    p.includes("ممكن") ||
    p.includes("أثر")
  ) {
    return {
      reply: `نقود في رواسي العمر مسار التنفيذ الكامل من **الاحتياج المؤهل حتى استدامة الأثر**:
1. استلام الاحتياج المؤهل.
2. هندسة الحلول التقنية والتنفيذية.
3. التنفيذ والتطوير.
4. الإطلاق والتمكين.
5. الاستدامة وقياس الأثر (SROI).`,
      suggestions: [
        "دعم وتنفيذ المشاريع والمبادرات",
        "التطوير وبناء المعززات المستقبلية",
        "التواصل عبر واتساب",
      ],
    };
  }

  // General fallback
  return {
    reply: `أهلاً بك في **رواسي العمر — الشريك الاستراتيجي والتنفيذي والتقني** ("جهة واحدة، مسار واضح").
نعمل عبر **4 ركائز تنفيذية معتمدة** بالتكامل مع حاضنة الجمعيات:
1. تنفيذ الحلول التقنية والتحول الرقمي
2. دعم وتنفيذ المشاريع والمبادرات
3. التطوير وبناء المعززات المستقبلية
4. التمكين التقني والتشغيلي للجمعيات

اختر أحد المسارات أدناه أو اكتب تفاصيل احتياجك لنبدأ فوراً.`,
    suggestions: [
      "تنفيذ الحلول التقنية والتحول الرقمي",
      "دعم وتنفيذ المشاريع والمبادرات",
      "كيف يتم التكامل مع حاضنة الجمعيات؟",
      "التواصل عبر واتساب",
    ],
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);

    if (!body || !Array.isArray(body.messages) || body.messages.length === 0) {
      return NextResponse.json(
        { error: "الرجاء إرسال محادثة صالحة تحتوي على رسائل." },
        { status: 400 }
      );
    }

    // Rate Limiting check
    const clientIp =
      req.headers.get("x-forwarded-for")?.split(",")[0] ||
      body.sessionId ||
      "anonymous-client";
    const limit = checkRateLimit(clientIp);

    if (!limit.allowed) {
      return NextResponse.json({
        success: true,
        reply: `وصلت إلى الحد الأقصى للمحادثات التلقائية في هذه الجلسة لحماية الموارد. يسعدنا وفريقنا التنفيذي خدمتكم ومتابعة طلبكم مباشرة عبر الواتساب على الرقم المباشر: ${OFFICIAL_CONTACT.display}.`,
        rateLimited: true,
        suggestions: ["المتابعة عبر واتساب", "استعراض القطاعات", "مرجع الجمعيات"],
      });
    }

    const lastUserMessage = [...body.messages]
      .reverse()
      .find((m: { role: string; content: string }) => m.role === "user");

    const userPrompt = lastUserMessage?.content || "";

    // If Gemini is unconfigured or key is not provided yet, use smart contextual fallback
    if (!isGeminiConfigured()) {
      const fallbackData = getSmartFallbackResponse(userPrompt);
      return NextResponse.json({
        success: true,
        reply: fallbackData.reply,
        leadCreated: fallbackData.leadCreated,
        fallback: true,
        suggestions: fallbackData.suggestions,
      });
    }

    const client = getGeminiClient();
    if (!client) {
      const fallbackData = getSmartFallbackResponse(userPrompt);
      return NextResponse.json({
        success: true,
        reply: fallbackData.reply,
        leadCreated: fallbackData.leadCreated,
        fallback: true,
        suggestions: fallbackData.suggestions,
      });
    }

    // Convert messages format for Gemini
    const recentMessages = body.messages.slice(-8);
    const contents = recentMessages.map((m: { role: string; content: string }) => ({
      role: m.role === "assistant" || m.role === "model" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    // Attempt generation with primary model then fallbacks
    const candidateModels = [DEFAULT_AI_MODEL, ...BACKUP_AI_MODELS];
    let geminiResponse: Awaited<
      ReturnType<typeof client.models.generateContent>
    > | null = null;
    let selectedModel = DEFAULT_AI_MODEL;

    for (const model of candidateModels) {
      try {
        geminiResponse = await client.models.generateContent({
          model,
          contents,
          config: {
            systemInstruction: buildSystemInstruction(),
            temperature: 0.3,
            tools: AI_TOOLS_DECLARATION,
          },
        });
        selectedModel = model;
        break;
      } catch (err: unknown) {
        console.warn(
          `Model ${model} failed with:`,
          err instanceof Error ? err.message : err
        );
      }
    }

    if (!geminiResponse) {
      const fallbackData = getSmartFallbackResponse(userPrompt);
      return NextResponse.json({
        success: true,
        reply: fallbackData.reply,
        leadCreated: fallbackData.leadCreated,
        fallback: true,
        suggestions: fallbackData.suggestions,
      });
    }

    // Check if Gemini invoked the saveProjectInquiry tool
    const functionCalls = geminiResponse.functionCalls;
    if (functionCalls && functionCalls.length > 0) {
      const call = functionCalls.find(
        (f) => f.name === "saveProjectInquiry"
      );

      if (call && call.args) {
        const lead = await persistAssistantLead({
          contactName: String(call.args.contactName || "عميل منصة رواسي العمر"),
          contactPhone: String(call.args.contactPhone || ""),
          entityType: call.args.entityType ? String(call.args.entityType) : undefined,
          sector: call.args.sector ? String(call.args.sector) : undefined,
          cityName: call.args.cityName ? String(call.args.cityName) : undefined,
          projectSummary: call.args.projectSummary
            ? String(call.args.projectSummary)
            : userPrompt,
        });

        const reply = `سُعدنا بتواصلكم أستاذ ${lead.contactName}!
تم قيد وتأهيل طلبكم بنجاح في نظام رواسي العمر تحت الرقم المرجعي الرسمي:
**${lead.refId}**

تم توثيق بياناتكم لقطاع (${lead.sectorName})، ويمكنكم الآن بنقرة واحدة أدناه الانتقال المباشر إلى واتساب الإدارة التنفيذية بملخص الطلب الموثق لمتابعة الدراسة الهندسية وتحديد موعد الاجتماع.`;

        return NextResponse.json({
          success: true,
          reply,
          leadCreated: {
            refId: lead.refId,
            contactName: lead.contactName,
            contactPhone: lead.contactPhone,
            whatsappUrl: lead.whatsappUrl,
          },
          suggestions: [
            "الانتقال إلى واتساب الإدارة التنفيذية",
            "استعراض نماذج مرجع الجمعيات",
            "استفسار آخر عن خدماتنا",
          ],
        });
      }
    }

    // Standard text reply
    const replyText =
      geminiResponse.text?.trim() ||
      "أهلاً بك. كيف يمكن لفريق رواسي العمر مساعدتك في مشاريعك واستشاراتك اليوم؟";

    return NextResponse.json({
      success: true,
      reply: replyText,
      modelUsed: selectedModel,
      suggestions: [
        "تنفيذ الحلول التقنية والتحول الرقمي",
        "دعم وتنفيذ المشاريع والمبادرات",
        "كيف يتم التكامل مع حاضنة الجمعيات؟",
        "أرغب في تسجيل طلب مشروع",
      ],
    });
  } catch (error: unknown) {
    console.error("AI Assistant API route error:", error);
    return NextResponse.json(
      {
        success: false,
        reply: `حدث خطأ غير متوقع أثناء معالجة استفسارك. يمكنك التواصل معنا مباشرة على واتساب الإدارة التنفيذية (${OFFICIAL_CONTACT.display}).`,
        error: error instanceof Error ? error.message : "Internal server error",
      },
      { status: 500 }
    );
  }
}
