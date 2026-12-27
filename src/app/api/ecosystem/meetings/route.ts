import { NextRequest, NextResponse } from "next/server";
import {
  CreateMeetingSchema,
  EcosystemDecision,
  EcosystemStaffOption,
  TaskStatus,
  UpdateMeetingSchema,
} from "@/lib/ecosystem/schemas";
import {
  fieldErrorsFromZod,
  isMissingRelationError,
  isStaffInAttendees,
  isValidUuid,
  loadStaffDirectory,
  mapDecisionRow,
  mapMeetingRow,
  migrationPendingResponse,
  requireEcosystemStaff,
  writeAuditLog,
} from "@/lib/ecosystem/server";

export async function GET(req: NextRequest) {
  const auth = await requireEcosystemStaff();
  if (!auth.ok) return auth.response;
  const { staffUser, supabase } = auth;

  const { searchParams } = new URL(req.url);
  const statusFilter = searchParams.get("status");
  const projectIdFilter = searchParams.get("projectId");

  let query = supabase
    .from("meetings")
    .select("*")
    .order("meeting_date", { ascending: false });

  if (statusFilter && statusFilter !== "all") {
    query = query.eq("status", statusFilter);
  }
  if (projectIdFilter && isValidUuid(projectIdFilter)) {
    query = query.eq("project_id", projectIdFilter);
  }

  const [meetingsRes, projectsRes, decisionsRes, staffList] = await Promise.all([
    query,
    supabase.from("projects").select("id, title, owner_id").order("created_at", { ascending: false }),
    supabase
      .from("meeting_decisions")
      .select("*")
      .order("created_at", { ascending: true }),
    loadStaffDirectory(supabase),
  ]);

  if (meetingsRes.error) {
    if (isMissingRelationError(meetingsRes.error)) {
      return migrationPendingResponse();
    }
    return NextResponse.json(
      { success: false, error: "تعذر جلب الاجتماعات من قاعدة البيانات." },
      { status: 502 }
    );
  }

  if (decisionsRes.error && isMissingRelationError(decisionsRes.error)) {
    return migrationPendingResponse();
  }

  const staffMap = new Map<string, EcosystemStaffOption>(
    staffList.map((s) => [s.id, s])
  );
  const projectTitleMap = new Map<string, string>();
  const ownedProjectIds = new Set<string>();
  const projectOptions: { id: string; title: string }[] = [];

  for (const p of projectsRes.data ?? []) {
    const pid = String(p.id);
    const title = String(p.title || "");
    projectTitleMap.set(pid, title);
    const owns = String(p.owner_id || "") === staffUser.id;
    if (owns) ownedProjectIds.add(pid);
    if (staffUser.role === "super_admin" || owns) {
      projectOptions.push({ id: pid, title });
    }
  }

  // Lookup converted tasks metadata
  const rawDecisions = (decisionsRes.data ?? []) as Record<string, unknown>[];
  const convertedTaskIds = rawDecisions
    .map((d) => (d.converted_task_id ? String(d.converted_task_id) : ""))
    .filter((v) => isValidUuid(v));

  const taskMetaMap = new Map<string, { projectId: string; status: TaskStatus }>();
  if (convertedTaskIds.length > 0) {
    const { data: taskRows } = await supabase
      .from("tasks")
      .select("id, project_id, status")
      .in("id", convertedTaskIds);
    for (const row of taskRows ?? []) {
      taskMetaMap.set(String(row.id), {
        projectId: String(row.project_id || ""),
        status: String(row.status || "todo") as TaskStatus,
      });
    }
  }

  const decisionsByMeeting = new Map<string, EcosystemDecision[]>();
  for (const dRow of rawDecisions) {
    const dec = mapDecisionRow(dRow, staffMap, taskMetaMap);
    const bucket = decisionsByMeeting.get(dec.meetingId) ?? [];
    bucket.push(dec);
    decisionsByMeeting.set(dec.meetingId, bucket);
  }

  const rawMeetings = (meetingsRes.data ?? []) as Record<string, unknown>[];
  const visibleMeetings = rawMeetings.filter((m) => {
    if (staffUser.role === "super_admin") return true;
    const organizerId = String(m.organizer_id || "");
    const projectId = m.project_id ? String(m.project_id) : "";
    return (
      organizerId === staffUser.id ||
      (projectId && ownedProjectIds.has(projectId)) ||
      isStaffInAttendees(m.attendees, staffUser.email, staffUser.id)
    );
  });

  const meetings = visibleMeetings.map((row) =>
    mapMeetingRow(row, staffMap, projectTitleMap, decisionsByMeeting)
  );

  return NextResponse.json({
    success: true,
    count: meetings.length,
    meetings,
    projectOptions,
    staffOptions: staffList,
    role: staffUser.role,
  });
}

export async function POST(req: NextRequest) {
  const auth = await requireEcosystemStaff();
  if (!auth.ok) return auth.response;
  const { staffUser, supabase } = auth;

  const body = await req.json().catch(() => null);
  const parsed = CreateMeetingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: "الرجاء التحقق من بيانات الاجتماع.",
        fields: fieldErrorsFromZod(parsed.error.issues),
      },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const organizerId =
    staffUser.role === "super_admin"
      ? input.organizerId || staffUser.id
      : staffUser.id;

  const projectTitleMap = new Map<string, string>();
  if (input.projectId) {
    const { data: project, error: projErr } = await supabase
      .from("projects")
      .select("id, title, owner_id")
      .eq("id", input.projectId)
      .maybeSingle();

    if (projErr) {
      if (isMissingRelationError(projErr)) return migrationPendingResponse();
      return NextResponse.json(
        { success: false, error: "تعذر التحقق من المشروع المرتبط." },
        { status: 502 }
      );
    }
    if (!project) {
      return NextResponse.json(
        { success: false, error: "المشروع المحدد غير موجود." },
        { status: 404 }
      );
    }
    if (
      staffUser.role === "sector_manager" &&
      String(project.owner_id || "") !== staffUser.id
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "عزل الصلاحيات (RBAC): لا يمكنك ربط اجتماع بمشروع لا تملكه.",
        },
        { status: 403 }
      );
    }
    projectTitleMap.set(String(project.id), String(project.title || ""));
  }

  const { data: inserted, error: insertErr } = await supabase
    .from("meetings")
    .insert({
      project_id: input.projectId ?? null,
      title: input.title,
      agenda: input.agenda || null,
      minutes: input.minutes || null,
      meeting_date: new Date(input.meetingDate).toISOString(),
      attendees: input.attendees,
      organizer_id: organizerId,
      status: input.status,
    })
    .select("*")
    .single();

  if (insertErr) {
    if (isMissingRelationError(insertErr)) return migrationPendingResponse();
    return NextResponse.json(
      { success: false, error: `تعذر جدولة الاجتماع: ${insertErr.message}` },
      { status: 502 }
    );
  }

  await writeAuditLog(
    supabase,
    staffUser.email,
    "MEETING_CREATED",
    "meetings",
    String(inserted.id),
    {
      title: input.title,
      project_id: input.projectId ?? null,
      meeting_date: inserted.meeting_date,
      organizer_id: organizerId,
      actor: staffUser.name,
    }
  );

  const staffList = await loadStaffDirectory(supabase);
  const meeting = mapMeetingRow(
    inserted as Record<string, unknown>,
    new Map(staffList.map((s) => [s.id, s])),
    projectTitleMap,
    new Map()
  );

  return NextResponse.json({ success: true, meeting }, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  const auth = await requireEcosystemStaff();
  if (!auth.ok) return auth.response;
  const { staffUser, supabase } = auth;

  const body = await req.json().catch(() => null);
  const parsed = UpdateMeetingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: "الرجاء التحقق من البيانات المرسلة لتحديث الاجتماع.",
        fields: fieldErrorsFromZod(parsed.error.issues),
      },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const { data: existing, error: fetchErr } = await supabase
    .from("meetings")
    .select("*")
    .eq("id", input.id)
    .maybeSingle();

  if (fetchErr) {
    if (isMissingRelationError(fetchErr)) return migrationPendingResponse();
    return NextResponse.json(
      { success: false, error: "تعذر جلب بيانات الاجتماع." },
      { status: 502 }
    );
  }
  if (!existing) {
    return NextResponse.json(
      { success: false, error: "لم يتم العثور على الاجتماع." },
      { status: 404 }
    );
  }

  if (staffUser.role === "sector_manager") {
    let ownsLinkedProject = false;
    if (existing.project_id) {
      const { data: proj } = await supabase
        .from("projects")
        .select("owner_id")
        .eq("id", String(existing.project_id))
        .maybeSingle();
      ownsLinkedProject = String(proj?.owner_id || "") === staffUser.id;
    }
    const isOrganizer = String(existing.organizer_id || "") === staffUser.id;
    if (!isOrganizer && !ownsLinkedProject) {
      return NextResponse.json(
        {
          success: false,
          error:
            "عزل الصلاحيات (RBAC): تعديل الاجتماع محصور بمنظّمه أو مالك المشروع أو المدير العام.",
        },
        { status: 403 }
      );
    }
  }

  const updates: Record<string, unknown> = {};
  if (input.projectId !== undefined) updates.project_id = input.projectId;
  if (input.title !== undefined) updates.title = input.title;
  if (input.agenda !== undefined) updates.agenda = input.agenda || null;
  if (input.minutes !== undefined) updates.minutes = input.minutes || null;
  if (input.meetingDate !== undefined) {
    updates.meeting_date = new Date(input.meetingDate).toISOString();
  }
  if (input.attendees !== undefined) updates.attendees = input.attendees;
  if (input.status !== undefined) updates.status = input.status;

  if (Object.keys(updates).length === 0) {
    return NextResponse.json(
      { success: false, error: "لا توجد تعديلات لحفظها." },
      { status: 400 }
    );
  }

  const { data: updated, error: updateErr } = await supabase
    .from("meetings")
    .update(updates)
    .eq("id", input.id)
    .select("*")
    .single();

  if (updateErr) {
    if (isMissingRelationError(updateErr)) return migrationPendingResponse();
    return NextResponse.json(
      { success: false, error: `تعذر تحديث الاجتماع: ${updateErr.message}` },
      { status: 502 }
    );
  }

  await writeAuditLog(
    supabase,
    staffUser.email,
    "MEETING_UPDATED",
    "meetings",
    input.id,
    {
      updates: {
        ...updates,
        minutes_updated: input.minutes !== undefined,
      },
      actor: staffUser.name,
    }
  );

  return NextResponse.json({ success: true, meeting: updated });
}
