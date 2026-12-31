import { z } from "zod";
import { CORE_PILLARS, PillarSlug } from "@/data/siteContent";

export const PILLAR_SLUGS = [
  "tech-solutions",
  "project-execution",
  "future-enablers",
  "technical-enablement",
] as const;

export const PROJECT_STATUSES = [
  "planning",
  "active",
  "review",
  "completed",
  "archived",
] as const;

export const TASK_STATUSES = [
  "todo",
  "in_progress",
  "blocked",
  "done",
] as const;

export const TASK_PRIORITIES = ["low", "medium", "high"] as const;

export const MEETING_STATUSES = [
  "scheduled",
  "completed",
  "archived",
] as const;

export const DECISION_STATUSES = ["open", "in_progress", "done"] as const;

export type ProjectStatus = (typeof PROJECT_STATUSES)[number];
export type TaskStatus = (typeof TASK_STATUSES)[number];
export type TaskPriority = (typeof TASK_PRIORITIES)[number];
export type MeetingStatus = (typeof MEETING_STATUSES)[number];
export type DecisionStatus = (typeof DECISION_STATUSES)[number];

export const ECOSYSTEM_PILLAR_OPTIONS: {
  slug: PillarSlug;
  title: string;
  shortLabel: string;
}[] = [
  {
    slug: "tech-solutions",
    title: CORE_PILLARS[0].title,
    shortLabel: "الحلول التقنية",
  },
  {
    slug: "project-execution",
    title: CORE_PILLARS[1].title,
    shortLabel: "تنفيذ المشاريع",
  },
  {
    slug: "future-enablers",
    title: CORE_PILLARS[2].title,
    shortLabel: "المعززات المستقبلية",
  },
  {
    slug: "technical-enablement",
    title: CORE_PILLARS[3].title,
    shortLabel: "تمكين الجمعيات",
  },
];

export const PROJECT_STATUS_META: Record<
  ProjectStatus,
  { label: string; className: string }
> = {
  planning: {
    label: "قيد التخطيط",
    className: "border-[#CBD5E1] bg-[#F2F8FC] text-[#163063]",
  },
  active: {
    label: "نشط / قيد التنفيذ",
    className: "border-[#2360A5]/20 bg-[#2360A5]/10 text-[#2360A5]",
  },
  review: {
    label: "مراجعة واعتماد",
    className: "border-[#47A3B8]/30 bg-[#47A3B8]/15 text-[#163063]",
  },
  completed: {
    label: "مكتمل",
    className: "border-emerald-500/25 bg-emerald-500/10 text-emerald-700",
  },
  archived: {
    label: "مؤرشف",
    className: "border-slate-300 bg-slate-100 text-[#475569]",
  },
};

export const TASK_STATUS_META: Record<
  TaskStatus,
  { label: string; className: string }
> = {
  todo: {
    label: "للتنفيذ",
    className: "border-[#CBD5E1] bg-[#F8FAFC] text-[#475569]",
  },
  in_progress: {
    label: "جاري العمل",
    className: "border-[#2360A5]/20 bg-[#2360A5]/10 text-[#2360A5]",
  },
  blocked: {
    label: "متعثرة / معلّقة",
    className: "border-red-500/20 bg-red-500/10 text-red-700",
  },
  done: {
    label: "منجزة",
    className: "border-emerald-500/25 bg-emerald-500/10 text-emerald-700",
  },
};

export const TASK_PRIORITY_META: Record<
  TaskPriority,
  { label: string; className: string }
> = {
  low: {
    label: "منخفضة",
    className: "border-[#E2ECF5] bg-[#F2F8FC] text-[#475569]",
  },
  medium: {
    label: "متوسطة",
    className: "border-amber-500/25 bg-amber-500/10 text-amber-700",
  },
  high: {
    label: "عالية",
    className: "border-red-500/25 bg-red-500/10 text-red-700",
  },
};

export const MEETING_STATUS_META: Record<
  MeetingStatus,
  { label: string; className: string }
> = {
  scheduled: {
    label: "مجدول",
    className: "border-[#2360A5]/20 bg-[#2360A5]/10 text-[#2360A5]",
  },
  completed: {
    label: "مكتمل",
    className: "border-emerald-500/25 bg-emerald-500/10 text-emerald-700",
  },
  archived: {
    label: "مؤرشف",
    className: "border-slate-300 bg-slate-100 text-[#475569]",
  },
};

export const DECISION_STATUS_META: Record<
  DecisionStatus,
  { label: string; className: string }
> = {
  open: {
    label: "مفتوح",
    className: "border-amber-500/25 bg-amber-500/10 text-amber-700",
  },
  in_progress: {
    label: "قيد التنفيذ",
    className: "border-[#2360A5]/20 bg-[#2360A5]/10 text-[#2360A5]",
  },
  done: {
    label: "منجز",
    className: "border-emerald-500/25 bg-emerald-500/10 text-emerald-700",
  },
};

export const ENTITY_TYPE_LABELS: Record<string, string> = {
  charity: "جمعية أهلية",
  waqf: "مؤسسة أهلية أو وقف خيري",
  donor: "جهة مانحة أو صندوق تنموي",
  private: "شركة أو قطاع خاص",
  government: "جهة حكومية أو شبه حكومية",
};

const LEGACY_SERVICE_TO_PILLAR: Record<string, PillarSlug> = {
  "tech-solutions": "tech-solutions",
  "digital-transformation": "tech-solutions",
  tech: "tech-solutions",
  "documentation-opportunities": "tech-solutions",
  "project-execution": "project-execution",
  "project-design": "project-execution",
  "studies-budgets": "project-execution",
  "project-closure": "project-execution",
  contracting: "project-execution",
  procurement: "project-execution",
  operations: "project-execution",
  "social-initiatives": "project-execution",
  "future-enablers": "future-enablers",
  "monitoring-evaluation": "future-enablers",
  supply: "future-enablers",
  "technical-enablement": "technical-enablement",
  "association-enablement": "technical-enablement",
  "association-services": "technical-enablement",
  governance: "technical-enablement",
  community: "technical-enablement",
};

export function mapInquiryServiceToPillar(services?: string[]): PillarSlug {
  if (!services || services.length === 0) return "project-execution";
  for (const s of services) {
    const mapped = LEGACY_SERVICE_TO_PILLAR[s.trim()];
    if (mapped) return mapped;
  }
  return "project-execution";
}

// ---------- Reusable Primitives ----------

const optionalDateSchema = z
  .union([
    z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "صيغة التاريخ يجب أن تكون YYYY-MM-DD"),
    z.literal(""),
    z.null(),
  ])
  .optional()
  .transform((v) => (v && v.trim().length > 0 ? v.trim() : null));

const optionalImageUrlSchema = z
  .union([
    z
      .string()
      .trim()
      .max(1000)
      .refine(
        (v) => v.startsWith("https://") || v.startsWith("http://"),
        "رابط الصورة يجب أن يبدأ بـ https://"
      ),
    z.literal(""),
    z.null(),
  ])
  .optional()
  .transform((v) => (v && v.trim().length > 0 ? v.trim() : null));

const outcomesMetricsSchema = z
  .record(
    z.string().trim().min(1).max(60),
    z.union([z.string().trim().max(100), z.number().finite()])
  )
  .default({});

const attendeeItemSchema = z.union([
  z.string().trim().min(1).max(160),
  z.object({
    id: z.string().trim().max(120).optional(),
    name: z.string().trim().min(1).max(120).optional(),
    email: z.string().trim().email("بريد إلكتروني غير صالح").max(160).optional(),
  }),
]);

// ---------- API Schemas ----------

export const ConvertLeadSchema = z.object({
  inquiryId: z.string().trim().min(1, "معرف الطلب مطلوب"),
  title: z
    .string()
    .trim()
    .min(3, "عنوان المشروع يجب أن لا يقل عن 3 أحرف")
    .max(160, "الحد الأقصى لعنوان المشروع 160 حرفاً"),
  pillarSlug: z.enum(PILLAR_SLUGS, {
    message: "يرجى اختيار ركيزة تنفيذ معتمدة",
  }),
  organizationName: z
    .string()
    .trim()
    .min(2, "اسم الجهة مطلوب")
    .max(160)
    .optional(),
  ownerId: z.string().trim().max(120).nullable().optional(),
  summary: z.string().trim().max(1200).optional(),
  startDate: optionalDateSchema,
  targetEndDate: optionalDateSchema,
  isPublic: z.boolean().optional().default(false),
});

export const CreateProjectSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(3, "عنوان المشروع يجب أن لا يقل عن 3 أحرف")
      .max(160, "الحد الأقصى لعنوان المشروع 160 حرفاً"),
    pillarSlug: z.enum(PILLAR_SLUGS, {
      message: "يرجى اختيار ركيزة تنفيذ معتمدة",
    }),
    organizationId: z.string().uuid("معرف الجهة غير صالح").optional(),
    organizationName: z.string().trim().min(2, "اسم الجهة مطلوب").max(160).optional(),
    entityType: z.string().trim().min(2).max(60).optional().default("charity"),
    city: z.string().trim().max(80).optional().default("الطائف"),
    contactName: z.string().trim().max(120).optional().default(""),
    contactEmail: z
      .union([z.string().trim().email("البريد الإلكتروني غير صالح").max(160), z.literal("")])
      .optional()
      .default(""),
    contactPhone: z.string().trim().max(40).optional().default(""),
    status: z.enum(PROJECT_STATUSES).optional().default("planning"),
    ownerId: z.string().trim().max(120).nullable().optional(),
    summary: z.string().trim().max(1500).optional().default(""),
    outcomesMetrics: outcomesMetricsSchema.optional(),
    coverImageUrl: optionalImageUrlSchema,
    isPublic: z.boolean().optional().default(false),
    startDate: optionalDateSchema,
    targetEndDate: optionalDateSchema,
  })
  .refine((data) => Boolean(data.organizationId || data.organizationName), {
    message: "يرجى اختيار جهة قائمة أو إدخال اسم الجهة الجديدة",
    path: ["organizationName"],
  });

export const UpdateProjectSchema = z.object({
  id: z.string().uuid("معرف المشروع غير صالح"),
  title: z.string().trim().min(3).max(160).optional(),
  pillarSlug: z.enum(PILLAR_SLUGS).optional(),
  status: z.enum(PROJECT_STATUSES).optional(),
  ownerId: z.string().trim().max(120).nullable().optional(),
  summary: z.string().trim().max(1500).optional(),
  outcomesMetrics: outcomesMetricsSchema.optional(),
  coverImageUrl: optionalImageUrlSchema,
  isPublic: z.boolean().optional(),
  startDate: optionalDateSchema,
  targetEndDate: optionalDateSchema,
});

export const CreateTaskSchema = z.object({
  projectId: z.string().uuid("معرف المشروع غير صالح"),
  title: z
    .string()
    .trim()
    .min(2, "عنوان المهمة مطلوب")
    .max(180, "الحد الأقصى لعنوان المهمة 180 حرفاً"),
  description: z.string().trim().max(1500).optional().default(""),
  status: z.enum(TASK_STATUSES).optional().default("todo"),
  priority: z.enum(TASK_PRIORITIES).optional().default("medium"),
  assigneeId: z.string().trim().max(120).nullable().optional(),
  dueDate: optionalDateSchema,
  meetingDecisionId: z.string().uuid().nullable().optional(),
});

export const UpdateTaskSchema = z.object({
  id: z.string().uuid("معرف المهمة غير صالح"),
  title: z.string().trim().min(2).max(180).optional(),
  description: z.string().trim().max(1500).optional(),
  status: z.enum(TASK_STATUSES).optional(),
  priority: z.enum(TASK_PRIORITIES).optional(),
  assigneeId: z.string().trim().max(120).nullable().optional(),
  dueDate: optionalDateSchema,
});

export const CreateMeetingSchema = z.object({
  projectId: z.string().uuid("معرف المشروع غير صالح").nullable().optional(),
  title: z
    .string()
    .trim()
    .min(3, "عنوان الاجتماع مطلوب")
    .max(180, "الحد الأقصى لعنوان الاجتماع 180 حرفاً"),
  agenda: z.string().trim().max(3000).optional().default(""),
  minutes: z.string().trim().max(8000).optional().default(""),
  meetingDate: z
    .string()
    .trim()
    .min(8, "تاريخ ووقت الاجتماع مطلوب")
    .refine((v) => !Number.isNaN(Date.parse(v)), "تاريخ الاجتماع غير صالح"),
  attendees: z.array(attendeeItemSchema).max(40).optional().default([]),
  organizerId: z.string().trim().max(120).nullable().optional(),
  status: z.enum(MEETING_STATUSES).optional().default("scheduled"),
});

export const UpdateMeetingSchema = z.object({
  id: z.string().uuid("معرف الاجتماع غير صالح"),
  projectId: z.string().uuid("معرف المشروع غير صالح").nullable().optional(),
  title: z.string().trim().min(3).max(180).optional(),
  agenda: z.string().trim().max(3000).optional(),
  minutes: z.string().trim().max(8000).optional(),
  meetingDate: z
    .string()
    .trim()
    .refine((v) => !Number.isNaN(Date.parse(v)), "تاريخ الاجتماع غير صالح")
    .optional(),
  attendees: z.array(attendeeItemSchema).max(40).optional(),
  status: z.enum(MEETING_STATUSES).optional(),
});

export const CreateDecisionSchema = z.object({
  meetingId: z.string().uuid("معرف الاجتماع غير صالح"),
  decisionText: z
    .string()
    .trim()
    .min(3, "نص القرار مطلوب")
    .max(1000, "الحد الأقصى لنص القرار 1000 حرف"),
  ownerId: z.string().trim().max(120).nullable().optional(),
  dueDate: optionalDateSchema,
});

export const UpdateDecisionSchema = z.union([
  z.object({
    action: z.literal("convert_to_task"),
    id: z.string().uuid("معرف القرار غير صالح"),
    projectId: z.string().uuid("معرف المشروع غير صالح").optional(),
    title: z.string().trim().min(2).max(180).optional(),
    priority: z.enum(TASK_PRIORITIES).optional().default("medium"),
    assigneeId: z.string().trim().max(120).nullable().optional(),
    dueDate: optionalDateSchema,
  }),
  z.object({
    action: z.literal("update").optional().default("update"),
    id: z.string().uuid("معرف القرار غير صالح"),
    decisionText: z.string().trim().min(3).max(1000).optional(),
    ownerId: z.string().trim().max(120).nullable().optional(),
    dueDate: optionalDateSchema,
    status: z.enum(DECISION_STATUSES).optional(),
  }),
]);

// ---------- Shared Domain Interfaces ----------

export interface EcosystemStaffOption {
  id: string;
  name: string;
  email: string;
  roleId: string;
  roleTitle: string;
}

export interface EcosystemOrganization {
  id: string;
  name: string;
  entityType: string;
  city: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  createdAt: string;
}

export interface EcosystemProject {
  id: string;
  inquiryId: string | null;
  inquiryRefId?: string | null;
  organizationId: string;
  organizationName: string;
  organizationCity?: string;
  title: string;
  pillarSlug: PillarSlug;
  status: ProjectStatus;
  ownerId: string | null;
  ownerName: string;
  summary: string;
  outcomesMetrics: Record<string, string | number>;
  coverImageUrl: string | null;
  isPublic: boolean;
  startDate: string | null;
  targetEndDate: string | null;
  createdAt: string;
  taskCounts: {
    total: number;
    done: number;
    inProgress: number;
    blocked: number;
  };
}

export interface EcosystemTask {
  id: string;
  projectId: string;
  projectTitle?: string;
  meetingDecisionId: string | null;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  assigneeId: string | null;
  assigneeName: string;
  dueDate: string | null;
  createdAt: string;
}

export type AttendeeEntry =
  | string
  | { id?: string; name?: string; email?: string };

export interface EcosystemDecision {
  id: string;
  meetingId: string;
  decisionText: string;
  ownerId: string | null;
  ownerName: string;
  dueDate: string | null;
  status: DecisionStatus;
  convertedTaskId: string | null;
  convertedTaskProjectId?: string | null;
  convertedTaskStatus?: TaskStatus | null;
  createdAt: string;
}

export interface EcosystemMeeting {
  id: string;
  projectId: string | null;
  projectTitle: string;
  title: string;
  agenda: string;
  minutes: string;
  meetingDate: string;
  attendees: AttendeeEntry[];
  organizerId: string | null;
  organizerName: string;
  status: MeetingStatus;
  createdAt: string;
  decisions: EcosystemDecision[];
}
