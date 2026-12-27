import { NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { ConvertLeadSchema } from "@/lib/ecosystem/schemas";
import {
  fieldErrorsFromZod,
  getOrCreateOrganization,
  isMissingRelationError,
  isValidUuid,
  loadStaffDirectory,
  mapProjectRow,
  migrationPendingResponse,
  requireEcosystemStaff,
  writeAuditLog,
} from "@/lib/ecosystem/server";

const CONVERTIBLE_STATUSES = new Set(["closed_won", "proposal_sent"]);

export async function POST(req: NextRequest) {
  const auth = await requireEcosystemStaff();
  if (!auth.ok) return auth.response;
  const { staffUser, supabase } = auth;

  const body = await req.json().catch(() => null);
  const parsed = ConvertLeadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: "الرجاء التحقق من بيانات تحويل الطلب إلى مشروع.",
        fields: fieldErrorsFromZod(parsed.error.issues),
      },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const lookupQuery = supabase.from("inquiries").select("*");
  const { data: inquiry, error: inqErr } = await (
    isValidUuid(input.inquiryId)
      ? lookupQuery.eq("id", input.inquiryId)
      : lookupQuery.eq("ref_id", input.inquiryId)
  ).maybeSingle();

  if (inqErr) {
    return NextResponse.json(
      { success: false, error: "تعذر جلب بيانات الطلب من قاعدة البيانات." },
      { status: 502 }
    );
  }
  if (!inquiry) {
    return NextResponse.json(
      { success: false, error: "لم يتم العثور على الطلب المحدد في Supabase." },
      { status: 404 }
    );
  }

  // Verify sector_manager RBAC access to this lead
  if (staffUser.role === "sector_manager") {
    const assignedTo = String(inquiry.assigned_to || "").toLowerCase();
    const services = Array.isArray(inquiry.services)
      ? inquiry.services.map(String)
      : [];
    const isAssigned = assignedTo === staffUser.email.toLowerCase();
    const matchesSector = Boolean(
      staffUser.sector && services.includes(staffUser.sector)
    );
    if (!isAssigned && !matchesSector) {
      return NextResponse.json(
        {
          success: false,
          error:
            "عزل الصلاحيات (RBAC): لا تملك صلاحية تحويل طلب غير مسند إليك أو خارج نطاقك.",
        },
        { status: 403 }
      );
    }
  }

  const status = String(inquiry.status || "");
  if (!CONVERTIBLE_STATUSES.has(status)) {
    return NextResponse.json(
      {
        success: false,
        error:
          "يمكن تحويل الطلبات المعتمدة فقط (حالة «تم إرسال العرض» أو «مغلق بنجاح»). يرجى تحديث حالة الطلب أولاً.",
      },
      { status: 400 }
    );
  }

  const inquiryUuid = String(inquiry.id);
  const inquiryRefId = String(inquiry.ref_id || "");

  // Check for existing converted project
  const { data: existingProj, error: existErr } = await supabase
    .from("projects")
    .select("id, title")
    .eq("inquiry_id", inquiryUuid)
    .maybeSingle();

  if (existErr) {
    if (isMissingRelationError(existErr)) return migrationPendingResponse();
    return NextResponse.json(
      { success: false, error: "تعذر التحقق من حالة التحويل السابقة." },
      { status: 502 }
    );
  }
  if (existingProj) {
    return NextResponse.json(
      {
        success: false,
        alreadyConverted: true,
        existingProjectId: String(existingProj.id),
        error: `تم تحويل هذا الطلب مسبقاً إلى مشروع (${existingProj.title}).`,
      },
      { status: 409 }
    );
  }

  const orgName =
    input.organizationName ||
    String(inquiry.entity_name || "").trim() ||
    String(inquiry.entity_type_name || "").trim() ||
    "جهة شريكة";

  const orgRes = await getOrCreateOrganization(supabase, {
    name: orgName,
    entityType: String(inquiry.entity_type || "charity"),
    city: String(inquiry.city || "الطائف"),
    contactName: String(inquiry.contact_name || ""),
    contactEmail: String(inquiry.contact_email || ""),
    contactPhone: String(inquiry.contact_phone || ""),
  });

  if (orgRes.error) {
    if (isMissingRelationError(orgRes.error)) return migrationPendingResponse();
    return NextResponse.json(
      { success: false, error: "تعذر تسجيل سجل الجهة الشريكة." },
      { status: 502 }
    );
  }
  if (!orgRes.organization) {
    return NextResponse.json(
      { success: false, error: "تعذر إنشاء الجهة الشريكة." },
      { status: 502 }
    );
  }

  const ownerId =
    staffUser.role === "super_admin"
      ? input.ownerId || staffUser.id
      : staffUser.id;

  const summary =
    input.summary?.trim() ||
    String(inquiry.notes || "").trim() ||
    `مشروع محوّل من طلب التأهيل ${inquiryRefId}`;

  const { data: createdProject, error: createErr } = await supabase
    .from("projects")
    .insert({
      inquiry_id: inquiryUuid,
      organization_id: orgRes.organization.id,
      title: input.title,
      pillar_slug: input.pillarSlug,
      status: "planning",
      owner_id: ownerId,
      summary,
      outcomes_metrics: {},
      is_public: input.isPublic,
      start_date: input.startDate ?? null,
      target_end_date: input.targetEndDate ?? null,
    })
    .select("*")
    .single();

  if (createErr) {
    if (isMissingRelationError(createErr)) return migrationPendingResponse();
    if (createErr.code === "23505") {
      return NextResponse.json(
        {
          success: false,
          alreadyConverted: true,
          error: "تم تحويل هذا الطلب إلى مشروع مسبقاً.",
        },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { success: false, error: `تعذر إنشاء المشروع: ${createErr.message}` },
      { status: 502 }
    );
  }

  const projectId = String(createdProject.id);

  // Record in lead_timeline_events + canonical audit_logs
  await Promise.all([
    supabase.from("lead_timeline_events").insert({
      inquiry_id: inquiryUuid,
      from_status: status,
      to_status: status,
      actor: staffUser.name,
      comment: `تم تحويل الطلب (${inquiryRefId}) إلى مشروع تنفيذي: ${input.title}`,
    }),
    writeAuditLog(
      supabase,
      staffUser.email,
      "LEAD_CONVERTED_TO_PROJECT",
      "projects",
      projectId,
      {
        inquiry_id: inquiryUuid,
        inquiry_ref_id: inquiryRefId,
        organization_id: orgRes.organization.id,
        organization_name: orgRes.organization.name,
        title: input.title,
        pillar_slug: input.pillarSlug,
        owner_id: ownerId,
        actor: staffUser.name,
      }
    ),
  ]);

  if (input.isPublic) {
    revalidateTag("public-showcase", { expire: 0 });
    revalidatePath("/");
  }

  const staffList = await loadStaffDirectory(supabase);
  const project = mapProjectRow(createdProject as Record<string, unknown>, {
    orgMap: new Map([[orgRes.organization.id, orgRes.organization]]),
    staffMap: new Map(staffList.map((s) => [s.id, s])),
    inquiryRefMap: new Map([[inquiryUuid, inquiryRefId]]),
    taskStatsMap: new Map(),
  });

  return NextResponse.json(
    {
      success: true,
      project,
      organization: orgRes.organization,
      inquiryRefId,
    },
    { status: 201 }
  );
}
