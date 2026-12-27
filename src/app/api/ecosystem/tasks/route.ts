import { NextRequest, NextResponse } from "next/server";
import {
  CreateTaskSchema,
  EcosystemStaffOption,
  UpdateTaskSchema,
} from "@/lib/ecosystem/schemas";
import {
  fieldErrorsFromZod,
  isMissingRelationError,
  isValidUuid,
  loadStaffDirectory,
  mapTaskRow,
  migrationPendingResponse,
  requireEcosystemStaff,
  writeAuditLog,
} from "@/lib/ecosystem/server";

export async function GET(req: NextRequest) {
  const auth = await requireEcosystemStaff();
  if (!auth.ok) return auth.response;
  const { staffUser, supabase } = auth;

  const { searchParams } = new URL(req.url);
  const projectId = searchParams.get("projectId");
  const statusFilter = searchParams.get("status");

  let query = supabase
    .from("tasks")
    .select("*")
    .order("created_at", { ascending: false });

  if (projectId && isValidUuid(projectId)) {
    query = query.eq("project_id", projectId);
  }
  if (statusFilter && statusFilter !== "all") {
    query = query.eq("status", statusFilter);
  }

  const [tasksRes, projectsRes, staffList] = await Promise.all([
    query,
    supabase.from("projects").select("id, title, owner_id"),
    loadStaffDirectory(supabase),
  ]);

  if (tasksRes.error) {
    if (isMissingRelationError(tasksRes.error)) {
      return migrationPendingResponse();
    }
    return NextResponse.json(
      { success: false, error: "تعذر جلب المهام من قاعدة البيانات." },
      { status: 502 }
    );
  }

  const projectTitleMap = new Map<string, string>();
  const ownedProjectIds = new Set<string>();
  for (const p of projectsRes.data ?? []) {
    const pid = String(p.id);
    projectTitleMap.set(pid, String(p.title || ""));
    if (String(p.owner_id || "") === staffUser.id) {
      ownedProjectIds.add(pid);
    }
  }

  const staffMap = new Map<string, EcosystemStaffOption>(
    staffList.map((s) => [s.id, s])
  );

  const rawTasks = (tasksRes.data ?? []) as Record<string, unknown>[];
  const visibleTasks = rawTasks.filter((row) => {
    if (staffUser.role === "super_admin") return true;
    const pid = String(row.project_id || "");
    const assigneeId = String(row.assignee_id || "");
    return assigneeId === staffUser.id || ownedProjectIds.has(pid);
  });

  const tasks = visibleTasks.map((row) =>
    mapTaskRow(row, staffMap, projectTitleMap)
  );

  return NextResponse.json({
    success: true,
    count: tasks.length,
    tasks,
    staffOptions: staffList,
  });
}

export async function POST(req: NextRequest) {
  const auth = await requireEcosystemStaff();
  if (!auth.ok) return auth.response;
  const { staffUser, supabase } = auth;

  const body = await req.json().catch(() => null);
  const parsed = CreateTaskSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: "الرجاء التحقق من بيانات المهمة.",
        fields: fieldErrorsFromZod(parsed.error.issues),
      },
      { status: 400 }
    );
  }

  const input = parsed.data;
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
      { success: false, error: "المشروع المرتبط غير موجود." },
      { status: 404 }
    );
  }

  const assigneeId =
    input.assigneeId !== undefined ? input.assigneeId || null : staffUser.id;

  if (staffUser.role === "sector_manager") {
    const ownsProject = String(project.owner_id || "") === staffUser.id;
    const assignsToSelf = assigneeId === staffUser.id;
    if (!ownsProject && !assignsToSelf) {
      return NextResponse.json(
        {
          success: false,
          error:
            "عزل الصلاحيات (RBAC): لا يمكنك إضافة مهمة لمشروع لا تملكه إلا إذا كانت مسندة إليك.",
        },
        { status: 403 }
      );
    }
  }

  const { data: inserted, error: insertErr } = await supabase
    .from("tasks")
    .insert({
      project_id: input.projectId,
      meeting_decision_id: input.meetingDecisionId ?? null,
      title: input.title,
      description: input.description || null,
      status: input.status,
      priority: input.priority,
      assignee_id: assigneeId,
      due_date: input.dueDate ?? null,
    })
    .select("*")
    .single();

  if (insertErr) {
    if (isMissingRelationError(insertErr)) return migrationPendingResponse();
    return NextResponse.json(
      { success: false, error: `تعذر إنشاء المهمة: ${insertErr.message}` },
      { status: 502 }
    );
  }

  await writeAuditLog(
    supabase,
    staffUser.email,
    "TASK_CREATED",
    "tasks",
    String(inserted.id),
    {
      project_id: input.projectId,
      title: input.title,
      priority: input.priority,
      assignee_id: assigneeId,
      actor: staffUser.name,
    }
  );

  const staffList = await loadStaffDirectory(supabase);
  const task = mapTaskRow(
    inserted as Record<string, unknown>,
    new Map(staffList.map((s) => [s.id, s])),
    new Map([[String(project.id), String(project.title || "")]])
  );

  return NextResponse.json({ success: true, task }, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  const auth = await requireEcosystemStaff();
  if (!auth.ok) return auth.response;
  const { staffUser, supabase } = auth;

  const body = await req.json().catch(() => null);
  const parsed = UpdateTaskSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: "الرجاء التحقق من البيانات المرسلة لتحديث المهمة.",
        fields: fieldErrorsFromZod(parsed.error.issues),
      },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const { data: existing, error: fetchErr } = await supabase
    .from("tasks")
    .select("*")
    .eq("id", input.id)
    .maybeSingle();

  if (fetchErr) {
    if (isMissingRelationError(fetchErr)) return migrationPendingResponse();
    return NextResponse.json(
      { success: false, error: "تعذر جلب المهمة." },
      { status: 502 }
    );
  }
  if (!existing) {
    return NextResponse.json(
      { success: false, error: "لم يتم العثور على المهمة." },
      { status: 404 }
    );
  }

  const { data: project } = await supabase
    .from("projects")
    .select("id, title, owner_id")
    .eq("id", String(existing.project_id))
    .maybeSingle();

  if (staffUser.role === "sector_manager") {
    const ownsProject =
      Boolean(project) && String(project?.owner_id || "") === staffUser.id;
    const isAssignee = String(existing.assignee_id || "") === staffUser.id;
    if (!ownsProject && !isAssignee) {
      return NextResponse.json(
        {
          success: false,
          error:
            "عزل الصلاحيات (RBAC): لا يمكنك تعديل مهمة غير مسندة إليك أو خارج مشاريعك.",
        },
        { status: 403 }
      );
    }
  }

  const updates: Record<string, unknown> = {};
  if (input.title !== undefined) updates.title = input.title;
  if (input.description !== undefined) {
    updates.description = input.description || null;
  }
  if (input.status !== undefined) updates.status = input.status;
  if (input.priority !== undefined) updates.priority = input.priority;
  if (input.assigneeId !== undefined) {
    updates.assignee_id = input.assigneeId || null;
  }
  if (input.dueDate !== undefined) updates.due_date = input.dueDate;

  if (Object.keys(updates).length === 0) {
    return NextResponse.json(
      { success: false, error: "لا توجد تعديلات لحفظها." },
      { status: 400 }
    );
  }

  const { data: updated, error: updateErr } = await supabase
    .from("tasks")
    .update(updates)
    .eq("id", input.id)
    .select("*")
    .single();

  if (updateErr) {
    if (isMissingRelationError(updateErr)) return migrationPendingResponse();
    return NextResponse.json(
      { success: false, error: `تعذر تحديث المهمة: ${updateErr.message}` },
      { status: 502 }
    );
  }

  await writeAuditLog(
    supabase,
    staffUser.email,
    "TASK_UPDATED",
    "tasks",
    input.id,
    {
      project_id: String(updated.project_id),
      updates,
      actor: staffUser.name,
    }
  );

  const staffList = await loadStaffDirectory(supabase);
  const projectTitleMap = new Map<string, string>();
  if (project) {
    projectTitleMap.set(String(project.id), String(project.title || ""));
  }
  const task = mapTaskRow(
    updated as Record<string, unknown>,
    new Map(staffList.map((s) => [s.id, s])),
    projectTitleMap
  );

  return NextResponse.json({ success: true, task });
}
