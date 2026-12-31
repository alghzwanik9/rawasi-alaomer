import { NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import {
  CreateProjectSchema,
  EcosystemOrganization,
  EcosystemStaffOption,
  UpdateProjectSchema,
} from "@/lib/ecosystem/schemas";
import {
  fieldErrorsFromZod,
  getOrCreateOrganization,
  isMissingRelationError,
  isValidUuid,
  loadStaffDirectory,
  mapOrganizationRow,
  mapProjectRow,
  migrationPendingResponse,
  requireEcosystemStaff,
  writeAuditLog,
} from "@/lib/ecosystem/server";

export async function GET(req: NextRequest) {
  const auth = await requireEcosystemStaff();
  if (!auth.ok) return auth.response;
  const { staffUser, supabase } = auth;

  const { searchParams } = new URL(req.url);
  const summaryMode = searchParams.get("summary");
  const statusFilter = searchParams.get("status");
  const pillarFilter = searchParams.get("pillar");
  const idFilter = searchParams.get("id");

  // Lightweight inquiry -> project map for /dashboard/leads
  if (summaryMode === "links") {
    const { data, error } = await supabase
      .from("projects")
      .select("id, inquiry_id, title, status, owner_id")
      .not("inquiry_id", "is", null);

    if (error) {
      if (isMissingRelationError(error)) return migrationPendingResponse();
      return NextResponse.json(
        { success: false, error: "تعذر جلب روابط المشاريع." },
        { status: 502 }
      );
    }

    const links: Record<
      string,
      { projectId: string; title: string; status: string }
    > = {};
    for (const row of data ?? []) {
      const inqId = row.inquiry_id ? String(row.inquiry_id) : "";
      if (!inqId) continue;
      if (
        staffUser.role === "sector_manager" &&
        row.owner_id !== staffUser.id
      ) {
        continue;
      }
      links[inqId] = {
        projectId: String(row.id),
        title: String(row.title || ""),
        status: String(row.status || "planning"),
      };
    }

    return NextResponse.json({ success: true, links });
  }

  let projectsQuery = supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false });

  if (statusFilter && statusFilter !== "all") {
    projectsQuery = projectsQuery.eq("status", statusFilter);
  }
  if (pillarFilter && pillarFilter !== "all") {
    projectsQuery = projectsQuery.eq("pillar_slug", pillarFilter);
  }
  if (idFilter && isValidUuid(idFilter)) {
    projectsQuery = projectsQuery.eq("id", idFilter);
  }

  const [projectsRes, orgsRes, tasksRes, staffList] = await Promise.all([
    projectsQuery,
    supabase.from("organizations").select("*").order("name", { ascending: true }),
    supabase.from("tasks").select("id, project_id, status, assignee_id"),
    loadStaffDirectory(supabase),
  ]);

  if (projectsRes.error) {
    if (isMissingRelationError(projectsRes.error)) {
      return migrationPendingResponse();
    }
    return NextResponse.json(
      { success: false, error: "تعذر جلب المشاريع من قاعدة البيانات." },
      { status: 502 }
    );
  }

  if (orgsRes.error && isMissingRelationError(orgsRes.error)) {
    return migrationPendingResponse();
  }

  const staffMap = new Map<string, EcosystemStaffOption>(
    staffList.map((s) => [s.id, s])
  );
  const organizations = (orgsRes.data ?? []).map((row) =>
    mapOrganizationRow(row as Record<string, unknown>)
  );
  const orgMap = new Map<string, EcosystemOrganization>(
    organizations.map((o) => [o.id, o])
  );

  // Task stats and assigned-project visibility for sector_manager
  const taskStatsMap = new Map<
    string,
    { total: number; done: number; inProgress: number; blocked: number }
  >();
  const assignedProjectIds = new Set<string>();

  if (!tasksRes.error && Array.isArray(tasksRes.data)) {
    for (const t of tasksRes.data) {
      const pid = String(t.project_id || "");
      const st = String(t.status || "todo");
      if (!pid) continue;
      if (String(t.assignee_id || "") === staffUser.id) {
        assignedProjectIds.add(pid);
      }
      const stats = taskStatsMap.get(pid) ?? {
        total: 0,
        done: 0,
        inProgress: 0,
        blocked: 0,
      };
      stats.total += 1;
      if (st === "done") stats.done += 1;
      if (st === "in_progress") stats.inProgress += 1;
      if (st === "blocked") stats.blocked += 1;
      taskStatsMap.set(pid, stats);
    }
  }

  const rawRows = (projectsRes.data ?? []) as Record<string, unknown>[];
  const visibleRows = rawRows.filter((row) => {
    if (staffUser.role === "super_admin") return true;
    const id = String(row.id);
    const ownerId = String(row.owner_id || "");
    return ownerId === staffUser.id || assignedProjectIds.has(id);
  });

  // Lookup inquiry ref_ids for converted projects
  const inquiryIds = visibleRows
    .map((r) => (r.inquiry_id ? String(r.inquiry_id) : ""))
    .filter((v) => isValidUuid(v));

  const inquiryRefMap = new Map<string, string>();
  if (inquiryIds.length > 0) {
    const { data: inqRows } = await supabase
      .from("inquiries")
      .select("id, ref_id")
      .in("id", inquiryIds);
    for (const row of inqRows ?? []) {
      inquiryRefMap.set(String(row.id), String(row.ref_id || ""));
    }
  }

  const projects = visibleRows.map((row) =>
    mapProjectRow(row, {
      orgMap,
      staffMap,
      inquiryRefMap,
      taskStatsMap,
    })
  );

  // Scope organizations list returned to sector_manager
  const visibleOrgIds = new Set(projects.map((p) => p.organizationId));
  const scopedOrganizations =
    staffUser.role === "super_admin"
      ? organizations
      : organizations.filter((o) => visibleOrgIds.has(o.id));

  return NextResponse.json({
    success: true,
    count: projects.length,
    projects,
    organizations: scopedOrganizations,
    staffOptions: staffList,
    role: staffUser.role,
  });
}

export async function POST(req: NextRequest) {
  const auth = await requireEcosystemStaff();
  if (!auth.ok) return auth.response;
  const { staffUser, supabase } = auth;

  const body = await req.json().catch(() => null);
  const parsed = CreateProjectSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: "الرجاء التحقق من البيانات المدخلة.",
        fields: fieldErrorsFromZod(parsed.error.issues),
      },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const ownerId =
    staffUser.role === "super_admin"
      ? input.ownerId || staffUser.id
      : staffUser.id;

  const orgRes = await getOrCreateOrganization(supabase, {
    organizationId: input.organizationId,
    name: input.organizationName || "جهة شريكة",
    entityType: input.entityType,
    city: input.city,
    contactName: input.contactName,
    contactEmail: input.contactEmail,
    contactPhone: input.contactPhone,
  });

  if (orgRes.error) {
    if (isMissingRelationError(orgRes.error)) return migrationPendingResponse();
    return NextResponse.json(
      { success: false, error: "تعذر إنشاء أو جلب سجل الجهة الشريكة." },
      { status: 502 }
    );
  }
  if (!orgRes.organization) {
    return NextResponse.json(
      { success: false, error: "لم يتم العثور على الجهة المحددة." },
      { status: 404 }
    );
  }

  const isPublic =
    staffUser.role === "super_admin" ? Boolean(input.isPublic) : false;

  const { data: inserted, error: insertErr } = await supabase
    .from("projects")
    .insert({
      organization_id: orgRes.organization.id,
      title: input.title,
      pillar_slug: input.pillarSlug,
      status: input.status,
      owner_id: ownerId,
      summary: input.summary || null,
      outcomes_metrics: input.outcomesMetrics ?? {},
      cover_image_url:
        staffUser.role === "super_admin" ? (input.coverImageUrl ?? null) : null,
      is_public: isPublic,
      start_date: input.startDate ?? null,
      target_end_date: input.targetEndDate ?? null,
    })
    .select("*")
    .single();

  if (insertErr) {
    if (isMissingRelationError(insertErr)) return migrationPendingResponse();
    return NextResponse.json(
      { success: false, error: `تعذر إنشاء المشروع: ${insertErr.message}` },
      { status: 502 }
    );
  }

  await writeAuditLog(
    supabase,
    staffUser.email,
    "PROJECT_CREATED",
    "projects",
    String(inserted.id),
    {
      title: input.title,
      pillar_slug: input.pillarSlug,
      organization_id: orgRes.organization.id,
      owner_id: ownerId,
      is_public: input.isPublic,
      actor: staffUser.name,
    }
  );

  if (isPublic) {
    revalidateTag("public-showcase", { expire: 0 });
    revalidatePath("/");
    revalidatePath("/projects");
  }

  const staffList = await loadStaffDirectory(supabase);
  const project = mapProjectRow(inserted as Record<string, unknown>, {
    orgMap: new Map([[orgRes.organization.id, orgRes.organization]]),
    staffMap: new Map(staffList.map((s) => [s.id, s])),
    inquiryRefMap: new Map(),
    taskStatsMap: new Map(),
  });

  return NextResponse.json(
    { success: true, project, organization: orgRes.organization },
    { status: 201 }
  );
}

export async function PATCH(req: NextRequest) {
  const auth = await requireEcosystemStaff();
  if (!auth.ok) return auth.response;
  const { staffUser, supabase } = auth;

  const body = await req.json().catch(() => null);
  const parsed = UpdateProjectSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: "الرجاء التحقق من البيانات المرسلة للتحديث.",
        fields: fieldErrorsFromZod(parsed.error.issues),
      },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const { data: existing, error: fetchErr } = await supabase
    .from("projects")
    .select("*")
    .eq("id", input.id)
    .maybeSingle();

  if (fetchErr) {
    if (isMissingRelationError(fetchErr)) return migrationPendingResponse();
    return NextResponse.json(
      { success: false, error: "تعذر التحقق من سجل المشروع." },
      { status: 502 }
    );
  }
  if (!existing) {
    return NextResponse.json(
      { success: false, error: "لم يتم العثور على المشروع المطلوب." },
      { status: 404 }
    );
  }

  if (
    staffUser.role === "sector_manager" &&
    String(existing.owner_id || "") !== staffUser.id
  ) {
    return NextResponse.json(
      {
        success: false,
        error: "عزل الصلاحيات (RBAC): لا يمكنك تعديل مشروع لا تملك إدارته.",
      },
      { status: 403 }
    );
  }

  const updates: Record<string, unknown> = {};
  if (input.title !== undefined) updates.title = input.title;
  if (input.pillarSlug !== undefined) updates.pillar_slug = input.pillarSlug;
  if (input.status !== undefined) updates.status = input.status;
  if (input.summary !== undefined) updates.summary = input.summary || null;
  if (input.outcomesMetrics !== undefined) {
    updates.outcomes_metrics = input.outcomesMetrics;
  }
  if (input.coverImageUrl !== undefined) {
    if (staffUser.role !== "super_admin") {
      return NextResponse.json(
        {
          success: false,
          error: "تعديل صورة عرض المشروع في الواجهة العامة محصور بالمدير العام فقط.",
        },
        { status: 403 }
      );
    }
    updates.cover_image_url = input.coverImageUrl;
  }
  if (input.isPublic !== undefined) {
    if (staffUser.role !== "super_admin") {
      return NextResponse.json(
        {
          success: false,
          error: "نشر أو إخفاء المشروع في الواجهة العامة محصور بالمدير العام فقط.",
        },
        { status: 403 }
      );
    }
    updates.is_public = input.isPublic;
  }
  if (input.startDate !== undefined) updates.start_date = input.startDate;
  if (input.targetEndDate !== undefined) {
    updates.target_end_date = input.targetEndDate;
  }
  if (input.ownerId !== undefined) {
    if (staffUser.role !== "super_admin") {
      return NextResponse.json(
        {
          success: false,
          error: "نقل ملكية المشروع محصور بصلاحية المدير العام فقط.",
        },
        { status: 403 }
      );
    }
    updates.owner_id = input.ownerId || null;
  }

  if (Object.keys(updates).length === 0) {
    return NextResponse.json(
      { success: false, error: "لا توجد تعديلات لحفظها." },
      { status: 400 }
    );
  }

  const { data: updated, error: updateErr } = await supabase
    .from("projects")
    .update(updates)
    .eq("id", input.id)
    .select("*")
    .single();

  if (updateErr) {
    if (isMissingRelationError(updateErr)) return migrationPendingResponse();
    return NextResponse.json(
      { success: false, error: `تعذر تحديث المشروع: ${updateErr.message}` },
      { status: 502 }
    );
  }

  await writeAuditLog(
    supabase,
    staffUser.email,
    input.isPublic !== undefined &&
      Object.keys(updates).length === 1
      ? "PROJECT_VISIBILITY_CHANGED"
      : "PROJECT_UPDATED",
    "projects",
    input.id,
    {
      updates,
      actor: staffUser.name,
    }
  );

  const showcaseTouched =
    existing.is_public ||
    updated.is_public ||
    "is_public" in updates;
  if (showcaseTouched) {
    revalidateTag("public-showcase", { expire: 0 });
    revalidatePath("/");
    revalidatePath("/projects");
  }

  const [orgRes, staffList] = await Promise.all([
    supabase
      .from("organizations")
      .select("*")
      .eq("id", String(updated.organization_id))
      .maybeSingle(),
    loadStaffDirectory(supabase),
  ]);

  const orgMap = new Map<string, EcosystemOrganization>();
  if (orgRes.data) {
    const org = mapOrganizationRow(orgRes.data as Record<string, unknown>);
    orgMap.set(org.id, org);
  }

  const project = mapProjectRow(updated as Record<string, unknown>, {
    orgMap,
    staffMap: new Map(staffList.map((s) => [s.id, s])),
    inquiryRefMap: new Map(),
    taskStatsMap: new Map(),
  });

  return NextResponse.json({ success: true, project });
}

export async function DELETE(req: NextRequest) {
  const auth = await requireEcosystemStaff();
  if (!auth.ok) return auth.response;
  const { staffUser, supabase } = auth;

  if (staffUser.role !== "super_admin") {
    return NextResponse.json(
      {
        success: false,
        error: "حذف المشاريع محصور بصلاحية المدير العام فقط.",
      },
      { status: 403 }
    );
  }

  const { searchParams } = new URL(req.url);
  const id = (searchParams.get("id") || "").trim();
  if (!isValidUuid(id)) {
    return NextResponse.json(
      { success: false, error: "معرف المشروع غير صالح." },
      { status: 400 }
    );
  }

  const { data: existing, error: fetchErr } = await supabase
    .from("projects")
    .select("id, title, is_public")
    .eq("id", id)
    .maybeSingle();

  if (fetchErr) {
    if (isMissingRelationError(fetchErr)) return migrationPendingResponse();
    return NextResponse.json(
      { success: false, error: "تعذر التحقق من سجل المشروع." },
      { status: 502 }
    );
  }
  if (!existing) {
    return NextResponse.json(
      { success: false, error: "لم يتم العثور على المشروع المطلوب." },
      { status: 404 }
    );
  }

  const { error: deleteErr } = await supabase
    .from("projects")
    .delete()
    .eq("id", id);

  if (deleteErr) {
    if (isMissingRelationError(deleteErr)) return migrationPendingResponse();
    return NextResponse.json(
      { success: false, error: `تعذر حذف المشروع: ${deleteErr.message}` },
      { status: 502 }
    );
  }

  await writeAuditLog(
    supabase,
    staffUser.email,
    "PROJECT_DELETED",
    "projects",
    id,
    {
      title: existing.title,
      actor: staffUser.name,
    }
  );

  if (existing.is_public) {
    revalidateTag("public-showcase", { expire: 0 });
    revalidatePath("/");
    revalidatePath("/projects");
  }

  return NextResponse.json({ success: true, deletedId: id });
}
