import { NextResponse } from "next/server";
import { SupabaseClient } from "@supabase/supabase-js";
import {
  getAuthenticatedStaffUser,
  getSupabaseAdminClient,
} from "@/lib/supabase/server";
import { UserProfile } from "@/data/portalAuth";
import { PillarSlug } from "@/data/siteContent";
import {
  AttendeeEntry,
  DecisionStatus,
  EcosystemDecision,
  EcosystemMeeting,
  EcosystemOrganization,
  EcosystemProject,
  EcosystemStaffOption,
  EcosystemTask,
  MeetingStatus,
  ProjectStatus,
  TaskPriority,
  TaskStatus,
} from "@/lib/ecosystem/schemas";

export const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isValidUuid(value?: string | null): value is string {
  return Boolean(value && UUID_RE.test(value));
}

export function isMissingRelationError(
  error: { code?: string; message?: string } | null | undefined
): boolean {
  if (!error) return false;
  if (error.code === "42P01" || error.code === "PGRST205") return true;
  const msg = (error.message || "").toLowerCase();
  return (
    msg.includes("could not find the table") ||
    msg.includes("does not exist") ||
    msg.includes("schema cache")
  );
}

export function migrationPendingResponse() {
  return NextResponse.json(
    {
      success: false,
      migrationPending: true,
      error:
        "جداول المرحلة الثانية غير مفعّلة بعد في قاعدة البيانات. يرجى تشغيل الملف supabase/migrations/20261224_ecosystem_expansion.sql في محرر SQL داخل Supabase.",
    },
    { status: 503 }
  );
}

export function fieldErrorsFromZod(issues: { path: PropertyKey[]; message: string }[]) {
  const fields: Record<string, string> = {};
  for (const issue of issues) {
    const key = issue.path.length > 0 ? issue.path.join(".") : "_root";
    if (!fields[key]) fields[key] = issue.message;
  }
  return fields;
}

export type EcosystemAuthResult =
  | {
      ok: true;
      staffUser: UserProfile;
      supabase: SupabaseClient;
    }
  | {
      ok: false;
      response: NextResponse;
    };

export async function requireEcosystemStaff(): Promise<EcosystemAuthResult> {
  const staffUser = await getAuthenticatedStaffUser();
  if (!staffUser) {
    return {
      ok: false,
      response: NextResponse.json(
        {
          success: false,
          error: "غير مصرح. يرجى تسجيل الدخول للوصول إلى منظومة العمليات.",
        },
        { status: 401 }
      ),
    };
  }

  if (
    staffUser.role !== "super_admin" &&
    staffUser.role !== "sector_manager"
  ) {
    return {
      ok: false,
      response: NextResponse.json(
        {
          success: false,
          error:
            "صلاحيات دورك الحالي لا تخوّلك الوصول إلى المشاريع والمهام والاجتماعات. الوصول محصور بالمدير العام ومديري القطاعات.",
        },
        { status: 403 }
      ),
    };
  }

  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return {
      ok: false,
      response: NextResponse.json(
        {
          success: false,
          migrationPending: true,
          error:
            "اتصال Supabase غير مهيأ في بيئة الخادم. يرجى ضبط متغيرات البيئة لتشغيل منظومة المشاريع والمهام.",
        },
        { status: 503 }
      ),
    };
  }

  return { ok: true, staffUser, supabase };
}

export async function writeAuditLog(
  supabase: SupabaseClient,
  userEmail: string,
  action: string,
  resourceType: string,
  resourceId: string | null,
  details: Record<string, unknown>
): Promise<void> {
  try {
    await supabase.from("audit_logs").insert({
      user_email: userEmail,
      action,
      resource_type: resourceType,
      resource_id: resourceId,
      details,
    });
  } catch (err) {
    console.error("Failed to insert audit log:", err);
  }
}

export async function loadStaffDirectory(
  supabase: SupabaseClient
): Promise<EcosystemStaffOption[]> {
  const { data, error } = await supabase
    .from("staff_profiles")
    .select("id, name, email, role_id, role_title, status")
    .eq("status", "نشط")
    .order("created_at", { ascending: true });

  if (error || !Array.isArray(data)) {
    return [];
  }

  return data.map((row) => ({
    id: String(row.id),
    name: String(row.name || ""),
    email: String(row.email || ""),
    roleId: String(row.role_id || ""),
    roleTitle: String(row.role_title || ""),
  }));
}

export function isStaffInAttendees(
  attendees: unknown,
  staffEmail: string,
  staffId: string
): boolean {
  if (!Array.isArray(attendees)) return false;
  const normalizedEmail = staffEmail.trim().toLowerCase();
  return attendees.some((entry) => {
    if (typeof entry === "string") {
      const normalized = entry.trim().toLowerCase();
      return normalized === normalizedEmail || entry.trim() === staffId;
    }
    if (entry && typeof entry === "object") {
      const rec = entry as Record<string, unknown>;
      const e = String(rec.email || "").trim().toLowerCase();
      const id = String(rec.id || rec.staff_id || "").trim();
      return (e && e === normalizedEmail) || (id && id === staffId);
    }
    return false;
  });
}

export async function getOrCreateOrganization(
  supabase: SupabaseClient,
  input: {
    organizationId?: string;
    name: string;
    entityType: string;
    city?: string;
    contactName?: string;
    contactEmail?: string;
    contactPhone?: string;
  }
): Promise<{ organization: EcosystemOrganization | null; error?: { code?: string; message?: string } }> {
  if (input.organizationId) {
    const { data, error } = await supabase
      .from("organizations")
      .select("*")
      .eq("id", input.organizationId)
      .maybeSingle();

    if (error) return { organization: null, error };
    if (data) return { organization: mapOrganizationRow(data) };
  }

  const trimmedName = input.name.trim();
  const { data: existing, error: lookupErr } = await supabase
    .from("organizations")
    .select("*")
    .ilike("name", trimmedName)
    .eq("entity_type", input.entityType)
    .limit(1)
    .maybeSingle();

  if (lookupErr) return { organization: null, error: lookupErr };
  if (existing) return { organization: mapOrganizationRow(existing) };

  const { data: created, error: insertErr } = await supabase
    .from("organizations")
    .insert({
      name: trimmedName,
      entity_type: input.entityType,
      city: input.city?.trim() || "الطائف",
      contact_name: input.contactName?.trim() || null,
      contact_email: input.contactEmail?.trim() || null,
      contact_phone: input.contactPhone?.trim() || null,
    })
    .select("*")
    .single();

  if (insertErr) return { organization: null, error: insertErr };
  return { organization: mapOrganizationRow(created) };
}

export function mapOrganizationRow(
  row: Record<string, unknown>
): EcosystemOrganization {
  return {
    id: String(row.id),
    name: String(row.name || ""),
    entityType: String(row.entity_type || ""),
    city: String(row.city || "الطائف"),
    contactName: String(row.contact_name || ""),
    contactEmail: String(row.contact_email || ""),
    contactPhone: String(row.contact_phone || ""),
    createdAt: String(row.created_at || ""),
  };
}

export function mapProjectRow(
  row: Record<string, unknown>,
  ctx: {
    orgMap: Map<string, EcosystemOrganization>;
    staffMap: Map<string, EcosystemStaffOption>;
    inquiryRefMap: Map<string, string>;
    taskStatsMap: Map<
      string,
      { total: number; done: number; inProgress: number; blocked: number }
    >;
  }
): EcosystemProject {
  const id = String(row.id);
  const organizationId = String(row.organization_id || "");
  const ownerId = row.owner_id ? String(row.owner_id) : null;
  const inquiryId = row.inquiry_id ? String(row.inquiry_id) : null;
  const org = ctx.orgMap.get(organizationId);
  const owner = ownerId ? ctx.staffMap.get(ownerId) : undefined;
  const rawMetrics = row.outcomes_metrics;
  const outcomesMetrics: Record<string, string | number> = {};
  if (rawMetrics && typeof rawMetrics === "object" && !Array.isArray(rawMetrics)) {
    for (const [k, v] of Object.entries(rawMetrics as Record<string, unknown>)) {
      if (typeof v === "string" || typeof v === "number") {
        outcomesMetrics[k] = v;
      }
    }
  }

  return {
    id,
    inquiryId,
    inquiryRefId: inquiryId ? ctx.inquiryRefMap.get(inquiryId) ?? null : null,
    organizationId,
    organizationName: org?.name || "جهة شريكة",
    organizationCity: org?.city || undefined,
    title: String(row.title || ""),
    pillarSlug: String(row.pillar_slug || "project-execution") as PillarSlug,
    status: String(row.status || "planning") as ProjectStatus,
    ownerId,
    ownerName: owner?.name || "غير مسند",
    summary: String(row.summary || ""),
    outcomesMetrics,
    coverImageUrl: row.cover_image_url ? String(row.cover_image_url) : null,
    isPublic: Boolean(row.is_public),
    startDate: row.start_date ? String(row.start_date) : null,
    targetEndDate: row.target_end_date ? String(row.target_end_date) : null,
    createdAt: String(row.created_at || ""),
    taskCounts: ctx.taskStatsMap.get(id) ?? {
      total: 0,
      done: 0,
      inProgress: 0,
      blocked: 0,
    },
  };
}

export function mapTaskRow(
  row: Record<string, unknown>,
  staffMap: Map<string, EcosystemStaffOption>,
  projectTitleMap?: Map<string, string>
): EcosystemTask {
  const projectId = String(row.project_id || "");
  const assigneeId = row.assignee_id ? String(row.assignee_id) : null;
  return {
    id: String(row.id),
    projectId,
    projectTitle: projectTitleMap?.get(projectId),
    meetingDecisionId: row.meeting_decision_id
      ? String(row.meeting_decision_id)
      : null,
    title: String(row.title || ""),
    description: String(row.description || ""),
    status: String(row.status || "todo") as TaskStatus,
    priority: String(row.priority || "medium") as TaskPriority,
    assigneeId,
    assigneeName: assigneeId ? staffMap.get(assigneeId)?.name || "غير مسند" : "غير مسند",
    dueDate: row.due_date ? String(row.due_date) : null,
    createdAt: String(row.created_at || ""),
  };
}

export function mapDecisionRow(
  row: Record<string, unknown>,
  staffMap: Map<string, EcosystemStaffOption>,
  taskMetaMap: Map<string, { projectId: string; status: TaskStatus }>
): EcosystemDecision {
  const ownerId = row.owner_id ? String(row.owner_id) : null;
  const convertedTaskId = row.converted_task_id
    ? String(row.converted_task_id)
    : null;
  const taskMeta = convertedTaskId ? taskMetaMap.get(convertedTaskId) : undefined;
  return {
    id: String(row.id),
    meetingId: String(row.meeting_id || ""),
    decisionText: String(row.decision_text || ""),
    ownerId,
    ownerName: ownerId ? staffMap.get(ownerId)?.name || "غير مسند" : "غير مسند",
    dueDate: row.due_date ? String(row.due_date) : null,
    status: String(row.status || "open") as DecisionStatus,
    convertedTaskId,
    convertedTaskProjectId: taskMeta?.projectId ?? null,
    convertedTaskStatus: taskMeta?.status ?? null,
    createdAt: String(row.created_at || ""),
  };
}

export function mapMeetingRow(
  row: Record<string, unknown>,
  staffMap: Map<string, EcosystemStaffOption>,
  projectTitleMap: Map<string, string>,
  decisionsByMeeting: Map<string, EcosystemDecision[]>
): EcosystemMeeting {
  const id = String(row.id);
  const projectId = row.project_id ? String(row.project_id) : null;
  const organizerId = row.organizer_id ? String(row.organizer_id) : null;
  const attendees: AttendeeEntry[] = Array.isArray(row.attendees)
    ? (row.attendees as AttendeeEntry[])
    : [];

  return {
    id,
    projectId,
    projectTitle: projectId
      ? projectTitleMap.get(projectId) || "مشروع مرتبط"
      : "اجتماع عام / تنسيقي",
    title: String(row.title || ""),
    agenda: String(row.agenda || ""),
    minutes: String(row.minutes || ""),
    meetingDate: String(row.meeting_date || ""),
    attendees,
    organizerId,
    organizerName: organizerId
      ? staffMap.get(organizerId)?.name || "غير محدد"
      : "غير محدد",
    status: String(row.status || "scheduled") as MeetingStatus,
    createdAt: String(row.created_at || ""),
    decisions: decisionsByMeeting.get(id) ?? [],
  };
}
