"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useSearchParams, ReadonlyURLSearchParams } from "next/navigation";
import {
  ShieldCheck,
  Check,
  ArrowLeft,
  ArrowRight,
  Phone,
  Building,
  Landmark,
  HeartHandshake,
  Briefcase,
  Layers,
  MapPin,
  Calendar,
  Wallet,
  User,
  Mail,
  MessageCircle,
  Copy,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { OFFICIAL_CONTACT } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface ServiceOption {
  id: string;
  number: string;
  badge: string;
  title: string;
  enTitle: string;
  description: string;
  tags: string[];
}

const PILLAR_IDS = {
  DIGITAL: "tech-solutions",
  EXECUTION: "project-execution",
  ENABLERS: "future-enablers",
  ASSOCIATIONS: "technical-enablement",
} as const;

const SERVICES_LIST: ServiceOption[] = [
  {
    id: PILLAR_IDS.DIGITAL,
    number: "01",
    badge: "الحلول التقنية والتحول الرقمي",
    title: "تنفيذ الحلول التقنية والتحول الرقمي",
    enTitle: "Technical Solutions & Digital Transformation",
    description:
      "بناء المنصات والأنظمة الرقمية الذكية التي ترفع كفاءة العمل وتسرّع الإنجاز.",
    tags: ["منصات رقمية", "تحول رقمي", "أتمتة العمليات", "أنظمة ذكية"],
  },
  {
    id: PILLAR_IDS.EXECUTION,
    number: "02",
    badge: "دعم وتنفيذ المشاريع",
    title: "دعم وتنفيذ المشاريع والمبادرات",
    enTitle: "Projects & Initiatives Support & Execution",
    description:
      "قيادة التنفيذ الفني والتشغيلي للمبادرات والمشاريع وتحويلها من خطط إلى واقع ملموس.",
    tags: ["قيادة التنفيذ", "إدارة المبادرات", "تمكين تشغيلي", "قياس الأثر"],
  },
  {
    id: PILLAR_IDS.ENABLERS,
    number: "03",
    badge: "التطوير والمعززات المستقبلية",
    title: "التطوير وبناء المعززات المستقبلية",
    enTitle: "Development & Future Enablers",
    description:
      "ابتكار حلول وممكنات رقمية ومعرفية تعزز استدامة الجهات وتواكب المستقبل.",
    tags: ["معززات مستقبلية", "ابتكار رقمي", "ممكنات معرفية", "استدامة الأثر"],
  },
  {
    id: PILLAR_IDS.ASSOCIATIONS,
    number: "04",
    badge: "تمكين الجمعيات",
    title: "التمكين التقني والتشغيلي للجمعيات",
    enTitle: "Technical & Operational Enablement for Associations",
    description:
      "مساندة الجمعيات والمؤسسات والأوقاف بالبنية التقنية والتنفيذية بالتكامل مع حاضنة الجمعيات.",
    tags: ["تمكين الجمعيات", "بنية تقنية", "تكامل مع الحاضنة", "تمكين تشغيلي"],
  },
];

interface EntityOption {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
}

const ENTITY_OPTIONS: EntityOption[] = [
  {
    id: "charity",
    title: "جمعية أهلية",
    subtitle: "مرخصة من المركز الوطني لتنمية القطاع غير الربحي",
    icon: <HeartHandshake className="size-5 text-[#2360A5]" />,
  },
  {
    id: "waqf",
    title: "مؤسسة أهلية أو وقف خيري",
    subtitle: "أوقاف عائلية، وصايا، مؤسسات أهلية مانحة ومستدامة",
    icon: <Landmark className="size-5 text-[#2360A5]" />,
  },
  {
    id: "donor",
    title: "جهة مانحة أو صندوق تنموي",
    subtitle: "صناديق استثمارية، برامج المسؤولية الاجتماعية للشركات",
    icon: <Layers className="size-5 text-[#3488C4]" />,
  },
  {
    id: "private",
    title: "شركة أو قطاع خاص",
    subtitle: "شركات ومؤسسات تطوير ومبادرات مسؤولية اجتماعية",
    icon: <Building className="size-5 text-[#47A3B8]" />,
  },
  {
    id: "government",
    title: "جهة حكومية أو شبه حكومية",
    subtitle: "مبادرات رؤية 2030، هيئات وطنية، وبرامج قطاعية تنموية",
    icon: <Briefcase className="size-5 text-[#163063]" />,
  },
];

const SERVICE_QUERY_MAP: Record<string, string> = {
  "tech-solutions": PILLAR_IDS.DIGITAL,
  "project-execution": PILLAR_IDS.EXECUTION,
  "future-enablers": PILLAR_IDS.ENABLERS,
  "technical-enablement": PILLAR_IDS.ASSOCIATIONS,
  "digital-transformation": PILLAR_IDS.DIGITAL,
  "association-enablement": PILLAR_IDS.ASSOCIATIONS,
  "project-design": PILLAR_IDS.EXECUTION,
  "studies-budgets": PILLAR_IDS.EXECUTION,
  "documentation-opportunities": PILLAR_IDS.DIGITAL,
  "monitoring-evaluation": PILLAR_IDS.ENABLERS,
  "project-closure": PILLAR_IDS.EXECUTION,
  "association-services": PILLAR_IDS.ASSOCIATIONS,
  governance: PILLAR_IDS.ASSOCIATIONS,
  "non-profit": PILLAR_IDS.ASSOCIATIONS,
  tech: PILLAR_IDS.DIGITAL,
  operations: PILLAR_IDS.EXECUTION,
  community: PILLAR_IDS.ASSOCIATIONS,
  "social-initiatives": PILLAR_IDS.EXECUTION,
};

function resolveInitialWizardState(searchParams: ReadonlyURLSearchParams | null) {
  let entityType = "charity";
  let selectedServices: string[] = [PILLAR_IDS.DIGITAL, PILLAR_IDS.ASSOCIATIONS];
  let projectNotes = "";

  if (!searchParams) {
    return { entityType, selectedServices, projectNotes };
  }

  const serviceParam =
    searchParams.get("service") ||
    searchParams.get("sector") ||
    searchParams.get("track");
  const entityParam = searchParams.get("entity");
  const procParam = searchParams.get("procedure");
  const blueprintParam = searchParams.get("blueprint");

  if (blueprintParam === "BP-NPO-01") {
    entityType = "charity";
    selectedServices = [PILLAR_IDS.DIGITAL, PILLAR_IDS.ASSOCIATIONS];
    projectNotes =
      "طلب تنفيذ نموذج التحول الرقمي والتمكين التقني للجمعيات (BP-NPO-01).";
  } else if (blueprintParam === "BP-WQF-02") {
    entityType = "waqf";
    selectedServices = [PILLAR_IDS.ENABLERS, PILLAR_IDS.EXECUTION];
    projectNotes =
      "طلب تنفيذ نموذج بناء المعززات الرقمية وقياس أثر البرامج الوقفية (BP-WQF-02).";
  } else if (blueprintParam === "BP-CSR-03") {
    entityType = "private";
    selectedServices = [PILLAR_IDS.EXECUTION, PILLAR_IDS.ENABLERS];
    projectNotes =
      "طلب تنفيذ نموذج مبادرة تنموية متكاملة وقياس أثرها (BP-CSR-03).";
  }

  if (serviceParam && SERVICE_QUERY_MAP[serviceParam]) {
    selectedServices = [SERVICE_QUERY_MAP[serviceParam]];
  }

  if (entityParam && ENTITY_OPTIONS.some((e) => e.id === entityParam)) {
    entityType = entityParam;
  }

  if (procParam) {
    if (!selectedServices.includes(PILLAR_IDS.ASSOCIATIONS)) {
      selectedServices = [...selectedServices, PILLAR_IDS.ASSOCIATIONS];
    }
    if (!projectNotes) {
      projectNotes = `طلب تمكين وتنفيذ مشروع تنموي (${procParam}).`;
    }
  }

  return { entityType, selectedServices, projectNotes };
}

const INPUT_CLASS =
  "w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-[15px] text-[#163063] placeholder:text-[#475569]/60 transition-all focus-visible:border-[#2360A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4]";

export function ProjectWizard() {
  const searchParams = useSearchParams();
  const initial = resolveInitialWizardState(searchParams);

  const [currentStep, setCurrentStep] = useState(1);

  // Step 1 & 2 State
  const [entityType, setEntityType] = useState(initial.entityType);
  const [entityName, setEntityName] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>(
    initial.selectedServices
  );
  const [projectNotes, setProjectNotes] = useState(initial.projectNotes);

  // Step 3 State
  const [projectName, setProjectName] = useState("");
  const [city, setCity] = useState("الطائف");
  const [budgetRange, setBudgetRange] = useState("500,000 - 1,500,000 ريال");
  const [timeline, setTimeline] = useState("فوري (خلال 30 يوماً)");
  const [needType, setNeedType] = useState("تنفيذ تقني وتشغيلي متكامل");

  // Step 4 State
  const [contactName, setContactName] = useState("");
  const [contactRole, setContactRole] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [meetingPreference, setMeetingPreference] = useState(
    "عن بُعد عبر Teams / Zoom"
  );
  const [agreeTerms, setAgreeTerms] = useState(true);

  // Submission State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedRefId, setSubmittedRefId] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [copiedRef, setCopiedRef] = useState(false);

  const toggleService = (serviceId: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const proceedToStep2 = () => {
    if (!entityType) {
      setErrorMsg("الرجاء اختيار نوع الجهة للمتابعة.");
      return;
    }
    setErrorMsg("");
    setCurrentStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const proceedToStep3 = () => {
    if (selectedServices.length === 0) {
      setErrorMsg("الرجاء تحديد ركيزة تنفيذ واحدة على الأقل.");
      return;
    }
    setErrorMsg("");
    setCurrentStep(3);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const proceedToStep4 = () => {
    setErrorMsg("");
    setCurrentStep(4);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!contactName.trim()) {
      setErrorMsg("الرجاء إدخال اسم ممثل الجهة.");
      return;
    }
    if (!contactPhone.trim()) {
      setErrorMsg("الرجاء إدخال رقم الجوال للتواصل.");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          entityType,
          entityName,
          services: selectedServices,
          notes: projectNotes,
          projectName,
          city,
          budgetRange,
          timeline,
          needType,
          contactName,
          contactRole,
          contactPhone,
          contactEmail,
          meetingPreference,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "فشل إرسال الطلب.");
      }

      setSubmittedRefId(data.refId);
      setWhatsappUrl(data.whatsappUrl);
      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "حدث خطأ غير متوقع. يرجى المحاولة لاحقاً.";
      setErrorMsg(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyRef = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(submittedRefId);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2000);
    }
  };

  const wizardSteps = [
    {
      step: 1,
      code: "01",
      title: "نوع الجهة والشريك",
      subtitle:
        ENTITY_OPTIONS.find((e) => e.id === entityType)?.title ||
        "تصنيف الكيان النظامي",
    },
    {
      step: 2,
      code: "02",
      title: "ركائز التنفيذ المطلوبة",
      subtitle:
        selectedServices.length > 0
          ? `${selectedServices.length} ركائز محددة`
          : "تحديد ركائز التنفيذ المعتمدة",
    },
    {
      step: 3,
      code: "03",
      title: "نطاق المشروع والميزانية",
      subtitle: `${city} • ${timeline}`,
    },
    {
      step: 4,
      code: "04",
      title: "بيانات التواصل والاعتماد",
      subtitle: contactName || "الممثل المعتمد للجهة",
    },
  ];

  const completionMap: Record<number, string> = {
    1: "25%",
    2: "50%",
    3: "75%",
    4: "95%",
  };

  return (
    <div dir="rtl" className="flex w-full flex-1 flex-col bg-white">
      {/* Top Breadcrumb & Direct Hotline Ribbon */}
      <div className="w-full border-b border-[#E2ECF5] bg-[#F2F8FC]/60 px-4 py-3 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 text-xs sm:text-sm">
          <div className="flex items-center gap-2 text-[#475569]">
            <Link href="/" className="transition-colors hover:text-[#163063]">
              الرئيسية
            </Link>
            <span className="text-[#CBD5E1]">/</span>
            <span className="font-semibold text-[#163063]">
              معالج تأهيل وبدء المشاريع
            </span>
          </div>

          <div className="hidden items-center gap-4 text-[#475569] sm:flex">
            <a
              href={OFFICIAL_CONTACT.telUrl}
              className="inline-flex items-center gap-1.5 font-medium text-[#2360A5] transition-colors hover:text-[#163063]"
            >
              <Phone className="size-3.5" />
              <span
                dir="ltr"
                className="inline-block whitespace-nowrap font-mono tabular-nums"
              >
                {OFFICIAL_CONTACT.display}
              </span>
            </a>
            <span className="text-[#CBD5E1]">|</span>
            <a
              href={`mailto:${OFFICIAL_CONTACT.email}`}
              className="inline-flex items-center gap-1.5 text-[#475569] transition-colors hover:text-[#163063]"
            >
              <Mail className="size-3.5 text-[#2360A5]" />
              <span
                dir="ltr"
                className="inline-block whitespace-nowrap font-mono"
              >
                {OFFICIAL_CONTACT.email}
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Split Container */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 pb-24 sm:px-6 md:py-12 md:pb-16 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* RIGHT STEPPER SIDEBAR (Calm Executive Navy #163063) */}
          <aside className="rounded-2xl bg-[#163063] p-6 text-right text-white md:p-8 lg:sticky lg:top-24 lg:col-span-4">
            <Badge
              variant="secondary"
              className="mb-5 gap-2 border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white"
            >
              <span className="size-1.5 rounded-full bg-[#47A3B8]" />
              معالج دراسة وتأهيل المشروع
            </Badge>

            <h1 className="text-2xl font-bold leading-snug tracking-tight text-white md:text-3xl">
              لنصنع معاً مشروعاً مستداماً
            </h1>
            <p className="mt-3 text-[15px] font-normal leading-[1.65] text-white/80">
              الشريك الاستراتيجي والتنفيذي والتقني لقيادة الحلول التقنية، ودعم
              وتنفيذ المشاريع، وبناء المعززات المستقبلية، والتمكين التقني
              والتشغيلي للجمعيات من الاحتياج المؤهل حتى قياس الأثر.
            </p>

            <Separator className="my-6 bg-white/15" />

            {/* Vertical 4-Step Indicator */}
            <nav aria-label="مراحل تأهيل المشروع" className="space-y-5">
              {wizardSteps.map((item, idx) => {
                const isCompleted = currentStep > item.step || isSubmitted;
                const isCurrent = currentStep === item.step && !isSubmitted;
                const canJump = !isSubmitted && item.step < currentStep;

                return (
                  <div key={item.code} className="flex items-start gap-4">
                    <div className="flex flex-col items-center">
                      <button
                        type="button"
                        disabled={!canJump}
                        onClick={() => canJump && setCurrentStep(item.step)}
                        aria-label={`الخطوة ${item.code}: ${item.title}`}
                        className={cn(
                          "flex size-9 items-center justify-center rounded-full border-2 font-mono text-xs font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4]",
                          isCompleted
                            ? "border-[#47A3B8] bg-[#47A3B8]/20 text-[#47A3B8]"
                            : isCurrent
                            ? "border-white bg-[#2360A5] text-white ring-4 ring-[#3488C4]/30"
                            : "border-white/25 bg-transparent text-white/60",
                          canJump && "cursor-pointer hover:border-white"
                        )}
                      >
                        {isCompleted ? (
                          <Check className="size-4 text-[#47A3B8]" />
                        ) : (
                          <span
                            dir="ltr"
                            className="inline-block whitespace-nowrap tabular-nums"
                          >
                            {item.code}
                          </span>
                        )}
                      </button>

                      {idx < wizardSteps.length - 1 && (
                        <div
                          className={cn(
                            "my-1 h-8 w-px",
                            isCompleted ? "bg-[#47A3B8]/50" : "bg-white/15"
                          )}
                        />
                      )}
                    </div>

                    <div className="pt-0.5">
                      <span
                        className={cn(
                          "text-xs",
                          isCurrent
                            ? "font-semibold text-[#A5C8FF]"
                            : isCompleted
                            ? "font-medium text-[#47A3B8]"
                            : "text-white/60"
                        )}
                      >
                        الخطوة{" "}
                        <span
                          dir="ltr"
                          className="inline-block whitespace-nowrap font-mono"
                        >
                          {item.code}
                        </span>
                        {isCompleted
                          ? " • مكتملة"
                          : isCurrent
                          ? " • قيد الإدخال"
                          : ""}
                      </span>
                      <p className="mt-0.5 text-sm font-semibold text-white">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs text-white/70">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </nav>

            {/* Bottom Assurance Box */}
            <div className="mt-8 rounded-xl border border-white/15 bg-white/5 p-4">
              <div className="flex items-start gap-3">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#47A3B8]/20 text-[#47A3B8]">
                  <ShieldCheck className="size-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-white">
                    جهة واحدة، مسار واضح، والتزام{" "}
                    <span
                      dir="ltr"
                      className="inline-block whitespace-nowrap font-mono"
                    >
                      100%
                    </span>
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-white/75">
                    يتولى الفريق الاستشاري فحص المتطلبات والتواصل معكم خلال{" "}
                    <span
                      dir="ltr"
                      className="inline-block whitespace-nowrap font-mono"
                    >
                      24
                    </span>{" "}
                    ساعة عمل.
                  </p>
                </div>
              </div>
            </div>
          </aside>

          {/* LEFT INTERACTIVE FORM CANVAS */}
          <section
            aria-label="نموذج تأهيل المشروع"
            className="scroll-mt-24 rounded-2xl border border-[#E2ECF5] bg-white p-6 pb-8 md:p-8 lg:col-span-8"
          >
            {isSubmitted ? (
              <div className="mx-auto max-w-xl py-6 text-center">
                <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="size-8" />
                </div>

                <Badge
                  variant="secondary"
                  className="mb-3 gap-1.5 border border-[#3488C4]/20 bg-[#F2F8FC] px-3 py-1 text-xs font-semibold text-[#2360A5]"
                >
                  <Sparkles className="size-3.5 text-[#3488C4]" />
                  تم تأهيل وتسجيل الطلب بنجاح
                </Badge>

                <h2 className="text-2xl font-bold leading-snug text-[#163063] md:text-3xl">
                  شكراً لتواصلكم مع رواسي العمر
                </h2>
                <p className="mx-auto mt-3 text-[15px] font-normal leading-[1.65] text-[#475569] md:text-base">
                  تم استلام طلب تأهيل مشروعكم رسمياً في منظومتنا الاستشارية،
                  وسيقوم المستشار التنفيذي بالتواصل معكم خلال{" "}
                  <span
                    dir="ltr"
                    className="inline-block whitespace-nowrap font-mono font-semibold text-[#163063]"
                  >
                    24
                  </span>{" "}
                  ساعة عمل.
                </p>

                {/* Reference ID Card */}
                <div className="mt-8 rounded-2xl border border-[#E2ECF5] bg-[#F2F8FC]/60 p-6 text-right">
                  <div className="mb-3 flex items-center justify-between border-b border-[#E2ECF5] pb-3">
                    <span className="text-xs font-semibold text-[#475569]">
                      الرقم المرجعي الرسمي للطلب
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyRef}
                      className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold text-[#2360A5] transition-colors hover:bg-white hover:text-[#163063] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4]"
                    >
                      {copiedRef ? (
                        <>
                          <Check className="size-3.5 text-emerald-600" />
                          <span className="text-emerald-700">تم النسخ</span>
                        </>
                      ) : (
                        <>
                          <Copy className="size-3.5" />
                          <span>نسخ الرقم</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span
                      dir="ltr"
                      className="inline-block whitespace-nowrap font-mono text-2xl font-bold tracking-wide text-[#163063] tabular-nums"
                    >
                      {submittedRefId}
                    </span>
                    <Badge
                      variant="secondary"
                      className="border border-[#3488C4]/20 bg-white px-3 py-1 text-xs font-medium text-[#2360A5]"
                    >
                      {city} • {timeline}
                    </Badge>
                  </div>
                </div>

                {/* WhatsApp Handoff */}
                <div className="mt-6 space-y-3">
                  <Button
                    asChild
                    size="xl"
                    className="w-full justify-center gap-2.5 bg-emerald-600 text-white hover:bg-emerald-700"
                  >
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="size-5" />
                      <span>المتابعة الفورية عبر واتساب بالرقم المرجعي</span>
                      <ExternalLink className="size-4 opacity-80" />
                    </a>
                  </Button>

                  <p className="text-xs leading-relaxed text-[#475569]">
                    يحتوي الرابط على رسالة رسمية مهيأة تتضمن رقمكم المرجعي
                    والمسارات المختارة للتواصل المباشر على{" "}
                    <span
                      dir="ltr"
                      className="inline-block whitespace-nowrap font-mono font-medium text-[#163063]"
                    >
                      {OFFICIAL_CONTACT.display}
                    </span>
                    {"\u200F"}.
                  </p>
                </div>

                <Separator className="my-8 bg-[#E2ECF5]" />

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="border-[#CBD5E1] bg-white text-[#163063] hover:bg-[#F2F8FC]"
                  >
                    <Link href="/">العودة للصفحة الرئيسية</Link>
                  </Button>
                  <Button
                    asChild
                    variant="secondary"
                    size="lg"
                    className="border border-[#3488C4]/20 bg-[#F2F8FC] text-[#2360A5] hover:bg-[#E2ECF5]/60"
                  >
                    <Link href="/sectors">
                      <span>استكشاف مسارات التنفيذ</span>
                      <ArrowLeft className="size-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                {errorMsg && (
                  <div
                    role="alert"
                    className="mb-6 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
                  >
                    <AlertCircle className="size-5 shrink-0 text-red-600" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* STEP 1 */}
                {currentStep === 1 && (
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#2360A5] sm:text-sm">
                        الخطوة{" "}
                        <span
                          dir="ltr"
                          className="inline-block whitespace-nowrap font-mono tabular-nums"
                        >
                          01
                        </span>{" "}
                        من{" "}
                        <span
                          dir="ltr"
                          className="inline-block whitespace-nowrap font-mono tabular-nums"
                        >
                          04
                        </span>{" "}
                        — تصنيف الكيان
                      </span>
                      <Badge
                        variant="secondary"
                        className="border border-[#3488C4]/20 bg-[#F2F8FC] font-mono text-xs font-semibold text-[#2360A5]"
                      >
                        <span
                          dir="ltr"
                          className="inline-block whitespace-nowrap tabular-nums"
                        >
                          {completionMap[1]}
                        </span>
                      </Badge>
                    </div>

                    <h2 className="text-2xl font-bold leading-snug text-[#163063] md:text-3xl">
                      ما هو تصنيف ونوع جهتكم أو منظمتكم؟
                    </h2>
                    <p className="mt-2 mb-6 text-[15px] font-normal leading-[1.65] text-[#475569] md:text-base">
                      نخصص المسار الاستشاري والتنفيذي بحسب الطبيعة النظامية
                      لكيانكم لضمان أعلى معايير الامتثال.
                    </p>

                    <div className="space-y-3">
                      {ENTITY_OPTIONS.map((opt) => {
                        const isSelected = entityType === opt.id;
                        return (
                          <button
                            type="button"
                            key={opt.id}
                            onClick={() => setEntityType(opt.id)}
                            aria-pressed={isSelected}
                            className={cn(
                              "flex w-full items-center justify-between gap-4 rounded-2xl border p-5 text-right transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4] md:p-6",
                              isSelected
                                ? "border-[#2360A5] bg-[#F2F8FC] ring-1 ring-[#2360A5]/30"
                                : "border-[#E2ECF5] bg-white hover:border-[#3488C4] hover:bg-[#F2F8FC]/40"
                            )}
                          >
                            <div className="flex items-center gap-4">
                              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[#E2ECF5] bg-white">
                                {opt.icon}
                              </div>
                              <div>
                                <h3 className="text-base font-semibold text-[#1E293B] md:text-lg">
                                  {opt.title}
                                </h3>
                                <p className="mt-0.5 text-xs leading-relaxed text-[#475569] sm:text-sm">
                                  {opt.subtitle}
                                </p>
                              </div>
                            </div>

                            <span
                              className={cn(
                                "flex size-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                                isSelected
                                  ? "border-[#2360A5] bg-[#2360A5] text-white"
                                  : "border-[#CBD5E1] bg-white"
                              )}
                            >
                              {isSelected && <Check className="size-3.5 stroke-[3]" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-6">
                      <label
                        htmlFor="entity-name"
                        className="mb-2 block text-sm font-semibold text-[#163063]"
                      >
                        اسم الجمعية أو الوقف أو الشركة{" "}
                        <span className="text-xs font-normal text-[#475569]">
                          (اختياري)
                        </span>
                      </label>
                      <input
                        id="entity-name"
                        type="text"
                        value={entityName}
                        onChange={(e) => setEntityName(e.target.value)}
                        placeholder="مثال: جمعية رواسي الخيرية، وقف عبد الله العمر، شركة..."
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>
                )}

                {/* STEP 2 */}
                {currentStep === 2 && (
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#2360A5] sm:text-sm">
                        الخطوة{" "}
                        <span
                          dir="ltr"
                          className="inline-block whitespace-nowrap font-mono tabular-nums"
                        >
                          02
                        </span>{" "}
                        من{" "}
                        <span
                          dir="ltr"
                          className="inline-block whitespace-nowrap font-mono tabular-nums"
                        >
                          04
                        </span>{" "}
                        — متطلبات المشروع
                      </span>
                      <Badge
                        variant="secondary"
                        className="border border-[#3488C4]/20 bg-[#F2F8FC] font-mono text-xs font-semibold text-[#2360A5]"
                      >
                        <span
                          dir="ltr"
                          className="inline-block whitespace-nowrap tabular-nums"
                        >
                          {completionMap[2]}
                        </span>
                      </Badge>
                    </div>

                    <h2 className="text-2xl font-bold leading-snug text-[#163063] md:text-3xl">
                      ما هي ركائز التنفيذ المعتمدة التي تحتاجها جهتكم؟
                    </h2>
                    <p className="mt-2 mb-6 text-[15px] font-normal leading-[1.65] text-[#475569] md:text-base">
                      يمكنكم تحديد ركيزة واحدة أو أكثر من ركائز التنفيذ الأربع
                      المعتمدة في رواسي العمر تحت إشراف تنفيذي موحد.
                    </p>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      {SERVICES_LIST.map((srv) => {
                        const isSelected = selectedServices.includes(srv.id);
                        return (
                          <button
                            type="button"
                            key={srv.id}
                            onClick={() => toggleService(srv.id)}
                            aria-pressed={isSelected}
                            className={cn(
                              "flex h-full flex-col justify-between rounded-2xl border p-6 text-right transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4]",
                              isSelected
                                ? "border-[#2360A5] bg-[#F2F8FC] ring-1 ring-[#2360A5]/30"
                                : "border-[#E2ECF5] bg-white hover:border-[#3488C4] hover:bg-[#F2F8FC]/40"
                            )}
                          >
                            <div>
                              <div className="mb-4 flex items-center justify-between">
                                <span
                                  className={cn(
                                    "flex size-6 items-center justify-center rounded-md border transition-colors",
                                    isSelected
                                      ? "border-[#2360A5] bg-[#2360A5] text-white"
                                      : "border-[#CBD5E1] bg-white text-transparent"
                                  )}
                                >
                                  <Check className="size-3.5 stroke-[3]" />
                                </span>
                                <div className="flex items-center gap-2">
                                  <Badge
                                    variant="secondary"
                                    className="border border-[#3488C4]/20 bg-white px-2.5 py-0.5 text-xs font-medium text-[#2360A5]"
                                  >
                                    {srv.badge}
                                  </Badge>
                                  <span
                                    dir="ltr"
                                    className="inline-block whitespace-nowrap font-mono text-xs font-semibold text-[#47A3B8]"
                                  >
                                    {srv.number}
                                  </span>
                                </div>
                              </div>

                              <h3 className="text-lg font-semibold text-[#1E293B]">
                                {srv.title}
                              </h3>
                              <p
                                dir="ltr"
                                className="mt-0.5 text-right text-xs font-medium text-[#475569]/80"
                              >
                                {srv.enTitle}
                              </p>
                              <p className="mt-2.5 text-sm font-normal leading-[1.65] text-[#475569]">
                                {srv.description}
                              </p>
                            </div>

                            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#E2ECF5] pt-3">
                              {srv.tags.slice(0, 3).map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-md border border-[#3488C4]/20 bg-white px-2 py-0.5 text-[11px] font-medium text-[#2360A5]"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-6">
                      <label
                        htmlFor="project-notes"
                        className="mb-2 block text-sm font-semibold text-[#163063]"
                      >
                        ملاحظات إضافية أو وصف موجز للمشروع{" "}
                        <span className="text-xs font-normal text-[#475569]">
                          (اختياري)
                        </span>
                      </label>
                      <textarea
                        id="project-notes"
                        value={projectNotes}
                        onChange={(e) => setProjectNotes(e.target.value)}
                        placeholder="اكتب هنا أية تفاصيل خاصة، موقع المشروع المستهدف، أو اشتراطات تود إبلاغ الفريق بها..."
                        rows={3}
                        className={cn(INPUT_CLASS, "resize-none")}
                      />
                    </div>
                  </div>
                )}

                {/* STEP 3 */}
                {currentStep === 3 && (
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#2360A5] sm:text-sm">
                        الخطوة{" "}
                        <span
                          dir="ltr"
                          className="inline-block whitespace-nowrap font-mono tabular-nums"
                        >
                          03
                        </span>{" "}
                        من{" "}
                        <span
                          dir="ltr"
                          className="inline-block whitespace-nowrap font-mono tabular-nums"
                        >
                          04
                        </span>{" "}
                        — الإطار الجغرافي والمالي
                      </span>
                      <Badge
                        variant="secondary"
                        className="border border-[#3488C4]/20 bg-[#F2F8FC] font-mono text-xs font-semibold text-[#2360A5]"
                      >
                        <span
                          dir="ltr"
                          className="inline-block whitespace-nowrap tabular-nums"
                        >
                          {completionMap[3]}
                        </span>
                      </Badge>
                    </div>

                    <h2 className="text-2xl font-bold leading-snug text-[#163063] md:text-3xl">
                      نطاق المشروع، النطاق الجغرافي، والميزانية
                    </h2>
                    <p className="mt-2 mb-6 text-[15px] font-normal leading-[1.65] text-[#475569] md:text-base">
                      تساعدنا هذه البيانات على تحديد الكوادر الاستشارية
                      والميدانية الأنسب لمشروعكم.
                    </p>

                    <div className="space-y-6">
                      <div>
                        <label
                          htmlFor="project-name"
                          className="mb-2 block text-sm font-semibold text-[#163063]"
                        >
                          اسم المشروع أو المبادرة (اسم تقديري)
                        </label>
                        <input
                          id="project-name"
                          type="text"
                          value={projectName}
                          onChange={(e) => setProjectName(e.target.value)}
                          placeholder="مثال: منصة التحول الرقمي للجمعية، تنفيذ مبادرة تنموية، بناء ممكنات قياس الأثر..."
                          className={INPUT_CLASS}
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="project-city"
                            className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-[#163063]"
                          >
                            <MapPin className="size-4 text-[#2360A5]" />
                            <span>المدينة / المنطقة بالمملكة</span>
                          </label>
                          <select
                            id="project-city"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            className={INPUT_CLASS}
                          >
                            <option value="الطائف">الطائف (المقر الرئيسي)</option>
                            <option value="الرياض">الرياض</option>
                            <option value="جدة">جدة</option>
                            <option value="مكة المكرمة">مكة المكرمة</option>
                            <option value="المدينة المنورة">المدينة المنورة</option>
                            <option value="الدمام والخبر">
                              المنطقة الشرقية (الدمام / الخبر)
                            </option>
                            <option value="القصيم">القصيم (بريدة / عنيزة)</option>
                            <option value="عسير وأبها">
                              عسير (أبها / خميس مشيط)
                            </option>
                            <option value="تبوك">تبوك</option>
                            <option value="حائل">حائل</option>
                            <option value="أخرى">مدينة / منطقة أخرى</option>
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="project-timeline"
                            className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-[#163063]"
                          >
                            <Calendar className="size-4 text-[#2360A5]" />
                            <span>الجدول الزمني المستهدف</span>
                          </label>
                          <select
                            id="project-timeline"
                            value={timeline}
                            onChange={(e) => setTimeline(e.target.value)}
                            className={INPUT_CLASS}
                          >
                            <option value="فوري (خلال 30 يوماً)">
                              فوري (خلال 30 يوماً عمل)
                            </option>
                            <option value="خلال الربع الحالي">
                              خلال الربع الحالي (1-3 أشهر)
                            </option>
                            <option value="تخطيط استراتيجي للعام القادم">
                              تخطيط مستقبلي (أكثر من 3 أشهر)
                            </option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="project-budget"
                            className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-[#163063]"
                          >
                            <Wallet className="size-4 text-[#47A3B8]" />
                            <span>الميزانية التقديرية المرصودة</span>
                          </label>
                          <select
                            id="project-budget"
                            value={budgetRange}
                            onChange={(e) => setBudgetRange(e.target.value)}
                            className={INPUT_CLASS}
                          >
                            <option value="أقل من 200,000 ريال">
                              أقل من 200,000 ريال
                            </option>
                            <option value="200,000 - 500,000 ريال">
                              200,000 - 500,000 ريال
                            </option>
                            <option value="500,000 - 1,500,000 ريال">
                              500,000 - 1,500,000 ريال
                            </option>
                            <option value="أكثر من 1,500,000 ريال">
                              أكثر من 1,500,000 ريال
                            </option>
                            <option value="لم تحدد بعد">
                              لم تحدد الميزانية بعد
                            </option>
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="project-need-type"
                            className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-[#163063]"
                          >
                            <Layers className="size-4 text-[#2360A5]" />
                            <span>طبيعة ونموذج الإسناد المطلوب</span>
                          </label>
                          <select
                            id="project-need-type"
                            value={needType}
                            onChange={(e) => setNeedType(e.target.value)}
                            className={INPUT_CLASS}
                          >
                            <option value="تنفيذ تقني وتشغيلي متكامل">
                              تنفيذ تقني وتشغيلي متكامل للمشروع
                            </option>
                            <option value="تطوير منصات وحلول رقمية">
                              هندسة وتطوير منصات وأنظمة رقمية ذكية
                            </option>
                            <option value="بناء معززات وممكنات مستقبلية">
                              تطوير وبناء معززات وممكنات مستقبلية
                            </option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 4 */}
                {currentStep === 4 && (
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#2360A5] sm:text-sm">
                        الخطوة{" "}
                        <span
                          dir="ltr"
                          className="inline-block whitespace-nowrap font-mono tabular-nums"
                        >
                          04
                        </span>{" "}
                        من{" "}
                        <span
                          dir="ltr"
                          className="inline-block whitespace-nowrap font-mono tabular-nums"
                        >
                          04
                        </span>{" "}
                        — بيانات التواصل والاعتماد
                      </span>
                      <Badge
                        variant="secondary"
                        className="border border-[#47A3B8]/30 bg-[#47A3B8]/10 font-mono text-xs font-semibold text-[#163063]"
                      >
                        <span
                          dir="ltr"
                          className="inline-block whitespace-nowrap tabular-nums"
                        >
                          {completionMap[4]}
                        </span>
                      </Badge>
                    </div>

                    <h2 className="text-2xl font-bold leading-snug text-[#163063] md:text-3xl">
                      بيانات التواصل ومسؤول المشروع المعتمد
                    </h2>
                    <p className="mt-2 mb-6 text-[15px] font-normal leading-[1.65] text-[#475569] md:text-base">
                      يرجى إدخال بيانات ضابط الاتصال أو صاحب القرار ليتمكن فريق
                      رواسي العمر من عقد جلسة المواءمة المبدئية.
                    </p>

                    <div className="space-y-5">
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-[#163063]"
                          >
                            <User className="size-4 text-[#2360A5]" />
                            <span>اسم ممثل الجهة / صاحب الطلب *</span>
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            required
                            value={contactName}
                            onChange={(e) => setContactName(e.target.value)}
                            placeholder="مثال: أ. عبد العزيز الدوسري"
                            className={INPUT_CLASS}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-role"
                            className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-[#163063]"
                          >
                            <Briefcase className="size-4 text-[#2360A5]" />
                            <span>المسمى الوظيفي</span>
                          </label>
                          <input
                            id="contact-role"
                            type="text"
                            value={contactRole}
                            onChange={(e) => setContactRole(e.target.value)}
                            placeholder="مثال: الرئيس التنفيذي، ناظر الوقف، مدير المشاريع..."
                            className={INPUT_CLASS}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contact-phone"
                            className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-[#163063]"
                          >
                            <Phone className="size-4 text-[#47A3B8]" />
                            <span>رقم الجوال للتواصل المباشر *</span>
                          </label>
                          <input
                            id="contact-phone"
                            type="tel"
                            required
                            dir="ltr"
                            value={contactPhone}
                            onChange={(e) => setContactPhone(e.target.value)}
                            placeholder={OFFICIAL_CONTACT.display}
                            className={cn(INPUT_CLASS, "font-mono text-right")}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-[#163063]"
                          >
                            <Mail className="size-4 text-[#2360A5]" />
                            <span>البريد الإلكتروني الرسمي</span>
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            dir="ltr"
                            value={contactEmail}
                            onChange={(e) => setContactEmail(e.target.value)}
                            placeholder="info@rawasialomar.sa"
                            className={cn(INPUT_CLASS, "text-right")}
                          />
                        </div>
                      </div>

                      <div>
                        <span className="mb-2 block text-sm font-semibold text-[#163063]">
                          الأسلوب المفضل لعقد جلسة المواءمة الأولية
                        </span>
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                          {[
                            "عن بُعد عبر Teams / Zoom",
                            "اتصال هاتفي مباشر",
                            "زيارة لمقرنا في الطائف",
                          ].map((pref) => {
                            const active = meetingPreference === pref;
                            return (
                              <button
                                type="button"
                                key={pref}
                                onClick={() => setMeetingPreference(pref)}
                                aria-pressed={active}
                                className={cn(
                                  "rounded-xl border px-3 py-3 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4]",
                                  active
                                    ? "border-[#2360A5] bg-[#163063] text-white"
                                    : "border-[#E2ECF5] bg-white text-[#475569] hover:border-[#3488C4] hover:bg-[#F2F8FC]"
                                )}
                              >
                                {pref}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="flex items-start gap-3 pt-2">
                        <input
                          id="terms"
                          type="checkbox"
                          checked={agreeTerms}
                          onChange={(e) => setAgreeTerms(e.target.checked)}
                          className="mt-1 size-4 rounded border-[#CBD5E1] text-[#163063] focus-visible:ring-2 focus-visible:ring-[#3488C4]"
                        />
                        <label
                          htmlFor="terms"
                          className="cursor-pointer text-xs leading-relaxed text-[#475569] sm:text-sm"
                        >
                          أوافق على قيام فريق رواسي العمر بدراسة متطلبات المشروع
                          المقدم والتواصل الرسمي لمناقشة خطة العمل وفق سياسة
                          الخصوصية وسرية البيانات.
                        </label>
                      </div>
                    </div>
                  </div>
                )}

                {/* Navigation Toolbar (Safe Bottom Clearance for Mobile Chat Widget) */}
                <div className="mt-10 flex flex-col-reverse items-center justify-between gap-4 border-t border-[#E2ECF5] pt-6 sm:flex-row">
                  {currentStep > 1 ? (
                    <Button
                      type="button"
                      variant="outline"
                      size="xl"
                      onClick={() => setCurrentStep((prev) => prev - 1)}
                      className="w-full border-[#CBD5E1] bg-white text-[#163063] hover:bg-[#F2F8FC] sm:w-auto"
                    >
                      <ArrowRight className="size-4" />
                      <span>السابق</span>
                    </Button>
                  ) : (
                    <Button
                      asChild
                      variant="outline"
                      size="xl"
                      className="w-full border-[#CBD5E1] bg-white text-[#475569] hover:bg-[#F2F8FC] hover:text-[#163063] sm:w-auto"
                    >
                      <Link href="/">إلغاء والعودة</Link>
                    </Button>
                  )}

                  <div className="flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
                    {currentStep === 2 && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569]">
                        <span className="size-2 rounded-full bg-[#47A3B8]" />
                        <span>
                          تم اختيار{" "}
                          <span
                            dir="ltr"
                            className="inline-block whitespace-nowrap font-mono font-semibold text-[#163063]"
                          >
                            {selectedServices.length}
                          </span>{" "}
                          ركائز
                        </span>
                      </span>
                    )}

                    {currentStep === 1 && (
                      <Button
                        type="button"
                        size="xl"
                        onClick={proceedToStep2}
                        className="w-full bg-[#163063] text-white hover:bg-[#2360A5] sm:w-auto"
                      >
                        <span>التالي: ركائز التنفيذ</span>
                        <ArrowLeft className="size-4" />
                      </Button>
                    )}

                    {currentStep === 2 && (
                      <Button
                        type="button"
                        size="xl"
                        onClick={proceedToStep3}
                        className="w-full bg-[#163063] text-white hover:bg-[#2360A5] sm:w-auto"
                      >
                        <span>التالي: نطاق المشروع</span>
                        <ArrowLeft className="size-4" />
                      </Button>
                    )}

                    {currentStep === 3 && (
                      <Button
                        type="button"
                        size="xl"
                        onClick={proceedToStep4}
                        className="w-full bg-[#163063] text-white hover:bg-[#2360A5] sm:w-auto"
                      >
                        <span>التالي: بيانات التواصل</span>
                        <ArrowLeft className="size-4" />
                      </Button>
                    )}

                    {currentStep === 4 && (
                      <Button
                        type="submit"
                        size="xl"
                        disabled={isSubmitting || !agreeTerms}
                        className="w-full bg-[#163063] text-white hover:bg-[#2360A5] sm:w-auto"
                      >
                        {isSubmitting ? (
                          <span>جاري تسجيل الطلب...</span>
                        ) : (
                          <>
                            <span>إرسال الطلب واعتماد الرقم المرجعي</span>
                            <ArrowLeft className="size-4" />
                          </>
                        )}
                      </Button>
                    )}
                  </div>
                </div>
              </form>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
