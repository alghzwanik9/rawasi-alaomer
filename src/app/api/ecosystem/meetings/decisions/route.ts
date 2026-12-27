import { NextRequest, NextResponse } from "next/server";
import {
  CreateDecisionSchema,
  EcosystemStaffOption,
  TaskStatus,
  UpdateDecisionSchema,
} from "@/lib/ecosystem/schemas";
import {
  fieldErrorsFromZod,
  isMissingRelationError,
  loadStaffDirectory,
  mapDecisionRow,
  mapTaskRow,
  migrationPendingResponse,
  requireEcosystemStaff,
  writeAuditLog,
} from "@/lib/ecosystem/server";

export async function POST(req: NextRequest) {
  const auth = await requireEcosystemStaff();
  if (!auth.ok) return auth.response;
  const { staffUser, supabase } = auth;

  const body = await req.json().catch(() => null);
  const parsed = CreateDecisionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: "الرجاء التحقق من بيانات القرار.",
        fields: fieldErrorsFromZod(parsed.error.issues),
      },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const { data: meeting, error: meetErr } = await supabase
    .from("meetings")
    .select("id, title, organizer_id, project_id")
    .eq("id", input.meetingId)
    .maybeSingle();

  if (meetErr) {
    if (isMissingRelationError(meetErr)) return migrationPendingResponse();
    return NextResponse.json(
      { success: false, error: "تعذر التحقق من الاجتماع المرتبط." },
      { status: 502 }
    );
  }
  if (!meeting) {
    return NextResponse.json(
      { success: false, error: "الاجتماع المحدد غير موجود." },
      { status: 404 }
    );
  }

  if (staffUser.role === "sector_manager") {
    let ownsLinkedProject = false;
    if (meeting.project_id) {
      const { data: proj } = await supabase
        .from("projects")
        .select("owner_id")
        .eq("id", String(meeting.project_id))
        .maybeSingle();
      ownsLinkedProject = String(proj?.owner_id || "") === staffUser.id;
    }
    const isOrganizer = String(meeting.organizer_id || "") === staffUser.id;
    if (!isOrganizer && !ownsLinkedProject) {
      return NextResponse.json(
        {
          success: false,
          error:
            "عزل الصلاحيات (RBAC): إضافة القرارات محصورة بمنظّم الاجتماع أو مالك المشروع أو المدير العام.",
        },
        { status: 403 }
      );
    }
  }

  const ownerId =
    input.ownerId !== undefined ? input.ownerId || null : staffUser.id;

  const { data: inserted, error: insertErr } = await supabase
    .from("meeting_decisions")
    .insert({
      meeting_id: input.meetingId,
      decision_text: input.decisionText,
      owner_id: ownerId,
      due_date: input.dueDate ?? null,
      status: "open",
    })
    .select("*")
    .single();

  if (insertErr) {
    if (isMissingRelationError(insertErr)) return migrationPendingResponse();
    return NextResponse.json(
      { success: false, error: `تعذر إضافة القرار: ${insertErr.message}` },
      { status: 502 }
    );
  }

  await writeAuditLog(
    supabase,
    staffUser.email,
    "DECISION_CREATED",
    "meeting_decisions",
    String(inserted.id),
    {
      meeting_id: input.meetingId,
      decision_text: input.decisionText,
      owner_id: ownerId,
      actor: staffUser.name,
    }
  );

  const staffList = await loadStaffDirectory(supabase);
  const decision = mapDecisionRow(
    inserted as Record<string, unknown>,
    new Map<string, EcosystemStaffOption>(staffList.map((s) => [s.id, s])),
    new Map()
  );

  return NextResponse.json({ success: true, decision }, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  const auth = await requireEcosystemStaff();
  if (!auth.ok) return auth.response;
  const { staffUser, supabase } = auth;

  const body = await req.json().catch(() => null);
  const parsed = UpdateDecisionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: "الرجاء التحقق من البيانات المرسلة.",
        fields: fieldErrorsFromZod(parsed.error.issues),
      },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const { data: decision, error: decErr } = await supabase
    .from("meeting_decisions")
    .select("*")
    .eq("id", input.id)
    .maybeSingle();

  if (decErr) {
    if (isMissingRelationError(decErr)) return migrationPendingResponse();
    return NextResponse.json(
      { success: false, error: "تعذر جلب القرار من قاعدة البيانات." },
      { status: 502 }
    );
  }
  if (!decision) {
    return NextResponse.json(
      { success: false, error: "لم يتم العثور على القرار المطلوب." },
      { status: 404 }
    );
  }

  const { data: meeting } = await supabase
    .from("meetings")
    .select("id, title, organizer_id, project_id")
    .eq("id", String(decision.meeting_id))
    .maybeSingle();

  if (staffUser.role === "sector_manager") {
    let ownsLinkedProject = false;
    if (meeting?.project_id) {
      const { data: proj } = await supabase
        .from("projects")
        .select("owner_id")
        .eq("id", String(meeting.project_id))
        .maybeSingle();
      ownsLinkedProject = String(proj?.owner_id || "") === staffUser.id;
    }
    const isOrganizer = String(meeting?.organizer_id || "") === staffUser.id;
    const isDecisionOwner = String(decision.owner_id || "") === staffUser.id;
    if (!isOrganizer && !ownsLinkedProject && !isDecisionOwner) {
      return NextResponse.json(
        {
          success: false,
          error:
            "عزل الصلاحيات (RBAC): لا تملك صلاحية تعديل أو تحويل هذا القرار.",
        },
        { status: 403 }
      );
    }
  }

  // ---- 1-click conversion: decision -> task ----
  if (input.action === "convert_to_task") {
    if (decision.converted_task_id) {
      return NextResponse.json(
        {
          success: false,
          alreadyConverted: true,
          existingTaskId: String(decision.converted_task_id),
          error: "تم تحويل هذا القرار إلى مهمة مسبقاً.",
        },
        { status: 409 }
      );
    }

    const targetProjectId =
      input.projectId || (meeting?.project_id ? String(meeting.project_id) : "");

    if (!targetProjectId) {
      return NextResponse.json(
        {
          success: false,
          requiresProject: true,
          error:
            "هذا الاجتماع غير مرتبط بمشروع بعد. يرجى اختيار المشروع الذي ستُضاف إليه المهمة.",
        },
        { status: 400 }
      );
    }

    const { data: targetProject, error: projErr } = await supabase
      .from("projects")
      .select("id, title, owner_id")
      .eq("id", targetProjectId)
      .maybeSingle();

    if (projErr) {
      if (isMissingRelationError(projErr)) return migrationPendingResponse();
      return NextResponse.json(
        { success: false, error: "تعذر التحقق من المشروع المستهدف." },
        { status: 502 }
      );
    }
    if (!targetProject) {
      return NextResponse.json(
        { success: false, error: "المشروع المستهدف غير موجود." },
        { status: 404 }
      );
    }

    const taskAssigneeId =
      input.assigneeId !== undefined
        ? input.assigneeId || null
        : decision.owner_id
        ? String(decision.owner_id)
        : staffUser.id;

    if (
      staffUser.role === "sector_manager" &&
      String(targetProject.owner_id || "") !== staffUser.id &&
      taskAssigneeId !== staffUser.id
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "عزل الصلاحيات (RBAC): لا يمكنك إنشاء مهمة في مشروع لا تملكه إلا إذا كانت مسندة إليك.",
        },
        { status: 403 }
      );
    }

    const taskTitle =
      input.title?.trim() || String(decision.decision_text || "").slice(0, 180);
    const taskDueDate =
      input.dueDate !== undefined
        ? input.dueDate
        : decision.due_date
        ? String(decision.due_date)
        : null;

    const { data: createdTask, error: taskErr } = await supabase
      .from("tasks")
      .insert({
        project_id: targetProjectId,
        meeting_decision_id: String(decision.id),
        title: taskTitle,
        description: `مهمة محوّلة تلقائياً من قرار الاجتماع: ${meeting?.title || ""}\n\n${String(decision.decision_text || "")}`.trim(),
        status: "todo",
        priority: input.priority,
        assignee_id: taskAssigneeId,
        due_date: taskDueDate,
      })
      .select("*")
      .single();

    if (taskErr) {
      if (isMissingRelationError(taskErr)) return migrationPendingResponse();
      return NextResponse.json(
        { success: false, error: `تعذر إنشاء المهمة: ${taskErr.message}` },
        { status: 502 }
      );
    }

    const taskId = String(createdTask.id);
    const { data: updatedDecision, error: linkErr } = await supabase
      .from("meeting_decisions")
      .update({
        converted_task_id: taskId,
        status: "in_progress",
      })
      .eq("id", String(decision.id))
      .select("*")
      .single();

    if (linkErr) {
      // Best-effort rollback of created task to keep bidirectional link consistent
      await supabase.from("tasks").delete().eq("id", taskId);
      return NextResponse.json(
        { success: false, error: "تعذر ربط القرار بالمهمة الجديدة." },
        { status: 502 }
      );
    }

    await writeAuditLog(
      supabase,
      staffUser.email,
      "DECISION_CONVERTED_TO_TASK",
      "meeting_decisions",
      String(decision.id),
      {
        meeting_id: String(decision.meeting_id),
        project_id: targetProjectId,
        task_id: taskId,
        assignee_id: taskAssigneeId,
        actor: staffUser.name,
      }
    );

    const staffList = await loadStaffDirectory(supabase);
    const staffMap = new Map<string, EcosystemStaffOption>(
      staffList.map((s) => [s.id, s])
    );

    return NextResponse.json({
      success: true,
      decision: mapDecisionRow(
        updatedDecision as Record<string, unknown>,
        staffMap,
        new Map([
          [
            taskId,
            {
              projectId: targetProjectId,
              status: String(createdTask.status || "todo") as TaskStatus,
            },
          ],
        ])
      ),
      task: mapTaskRow(
        createdTask as Record<string, unknown>,
        staffMap,
        new Map([[targetProjectId, String(targetProject.title || "")]])
      ),
    });
  }

  // ---- Standard decision update ----
  const updates: Record<string, unknown> = {};
  if (input.decisionText !== undefined) updates.decision_text = input.decisionText;
  if (input.ownerId !== undefined) updates.owner_id = input.ownerId || null;
  if (input.dueDate !== undefined) updates.due_date = input.dueDate;
  if (input.status !== undefined) updates.status = input.status;

  if (Object.keys(updates).length === 0) {
    return NextResponse.json(
      { success: false, error: "لا توجد تعديلات لحفظها." },
      { status: 400 }
    );
  }

  const { data: updated, error: updateErr } = await supabase
    .from("meeting_decisions")
    .update(updates)
    .eq("id", input.id)
    .select("*")
    .single();

  if (updateErr) {
    if (isMissingRelationError(updateErr)) return migrationPendingResponse();
    return NextResponse.json(
      { success: false, error: `تعذر تحديث القرار: ${updateErr.message}` },
      { status: 502 }
    );
  }

  await writeAuditLog(
    supabase,
    staffUser.email,
    "DECISION_UPDATED",
    "meeting_decisions",
    input.id,
    {
      meeting_id: String(updated.meeting_id),
      updates,
      actor: staffUser.name,
    }
  );

  const staffList = await loadStaffDirectory(supabase);
  const taskMetaMap = new Map<string, { projectId: string; status: TaskStatus }>();
  if (updated.converted_task_id) {
    const { data: t } = await supabase
      .from("tasks")
      .select("id, project_id, status")
      .eq("id", String(updated.converted_task_id))
      .maybeSingle();
    if (t) {
      taskMetaMap.set(String(t.id), {
        projectId: String(t.project_id),
        status: String(t.status || "todo") as TaskStatus,
      });
    }
  }

  return NextResponse.json({
    success: true,
    decision: mapDecisionRow(
      updated as Record<string, unknown>,
      new Map<string, EcosystemStaffOption>(staffList.map((s) => [s.id, s])),
      taskMetaMap
    ),
  });
}
