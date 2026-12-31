"use client";

import React, { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  Eye,
  EyeOff,
  FolderKanban,
  ImagePlus,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { DEMO_USERS, getCurrentUser, UserProfile } from "@/data/portalAuth";
import { PillarSlug } from "@/data/siteContent";
import {
  ECOSYSTEM_PILLAR_OPTIONS,
  ENTITY_TYPE_LABELS,
  EcosystemOrganization,
  EcosystemProject,
  EcosystemStaffOption,
  EcosystemTask,
  PROJECT_STATUS_META,
  ProjectStatus,
  TASK_PRIORITY_META,
  TASK_STATUS_META,
  TaskPriority,
  TaskStatus,
} from "@/lib/ecosystem/schemas";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const INPUT_CLASS =
  "h-10 w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 text-sm text-[#163063] placeholder:text-[#475569]/60 focus-visible:border-[#2360A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4]/40";

interface MetricRow {
  key: string;
  value: string;
}

function getPillarTitle(slug: PillarSlug): string {
  return (
    ECOSYSTEM_PILLAR_OPTIONS.find((p) => p.slug === slug)?.title ||
    "دعم وتنفيذ المشاريع والمبادرات"
  );
}

function getPillarShort(slug: PillarSlug): string {
  return (
    ECOSYSTEM_PILLAR_OPTIONS.find((p) => p.slug === slug)?.shortLabel ||
    "تنفيذ المشاريع"
  );
}

function ProjectsWorkspaceInner() {
  const searchParams = useSearchParams();
  const initialProjectId = searchParams.get("project");

  const [currentUser, setCurrentUser] = useState<UserProfile>(
    DEMO_USERS.super_admin
  );
  const [projects, setProjects] = useState<EcosystemProject[]>([]);
  const [organizations, setOrganizations] = useState<EcosystemOrganization[]>(
    []
  );
  const [staffOptions, setStaffOptions] = useState<EcosystemStaffOption[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [migrationPendingMsg, setMigrationPendingMsg] = useState<string | null>(
    null
  );
  const [accessDeniedMsg, setAccessDeniedMsg] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [pillarFilter, setPillarFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  // Selected project drawer & tasks
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    initialProjectId
  );
  const [projectTasks, setProjectTasks] = useState<EcosystemTask[]>([]);
  const [tasksLoading, setTasksLoading] = useState(false);
  const [isSavingProject, setIsSavingProject] = useState(false);

  // Detail editable fields
  const [editTitle, setEditTitle] = useState("");
  const [editSummary, setEditSummary] = useState("");
  const [editCoverUrl, setEditCoverUrl] = useState("");
  const [isUploadingEditCover, setIsUploadingEditCover] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [isDeletingProject, setIsDeletingProject] = useState(false);
  const [editStatus, setEditStatus] = useState<ProjectStatus>("planning");
  const [editPillar, setEditPillar] = useState<PillarSlug>("project-execution");
  const [editOwnerId, setEditOwnerId] = useState("");
  const [editStartDate, setEditStartDate] = useState("");
  const [editTargetEndDate, setEditTargetEndDate] = useState("");
  const [editMetrics, setEditMetrics] = useState<MetricRow[]>([]);

  // New task inline form
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskPriority, setNewTaskPriority] =
    useState<TaskPriority>("medium");
  const [newTaskAssigneeId, setNewTaskAssigneeId] = useState("");
  const [newTaskDueDate, setNewTaskDueDate] = useState("");
  const [isAddingTask, setIsAddingTask] = useState(false);

  // Add project modal
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newProjectTitle, setNewProjectTitle] = useState("");
  const [newProjectPillar, setNewProjectPillar] =
    useState<PillarSlug>("tech-solutions");
  const [newProjectOrgId, setNewProjectOrgId] = useState("");
  const [newProjectOrgName, setNewProjectOrgName] = useState("");
  const [newProjectEntityType, setNewProjectEntityType] = useState("charity");
  const [newProjectCity, setNewProjectCity] = useState("الطائف");
  const [newProjectOwnerId, setNewProjectOwnerId] = useState("");
  const [newProjectSummary, setNewProjectSummary] = useState("");
  const [newProjectCoverUrl, setNewProjectCoverUrl] = useState("");
  const [isUploadingNewCover, setIsUploadingNewCover] = useState(false);
  const [newProjectStart, setNewProjectStart] = useState("");
  const [newProjectEnd, setNewProjectEnd] = useState("");
  const [newProjectPublic, setNewProjectPublic] = useState(false);
  const [isCreatingProject, setIsCreatingProject] = useState(false);

  const selectedProject = useMemo(
    () => projects.find((p) => p.id === selectedProjectId) ?? null,
    [projects, selectedProjectId]
  );

  const fetchProjects = useCallback(async () => {
    setIsLoading(true);
    setMigrationPendingMsg(null);
    setAccessDeniedMsg(null);
    try {
      const res = await fetch("/api/ecosystem/projects", { cache: "no-store" });
      const data = await res.json();
      if (res.status === 401 || res.status === 403) {
        setProjects([]);
        setAccessDeniedMsg(
          data.error || "لا تملك صلاحية الوصول إلى وحدة المشاريع والمهام."
        );
        return;
      }
      if (res.status === 503 && data.migrationPending) {
        setProjects([]);
        setMigrationPendingMsg(data.error);
        return;
      }
      if (data.success) {
        setProjects(data.projects || []);
        setOrganizations(data.organizations || []);
        setStaffOptions(data.staffOptions || []);
      } else {
        toast.error(data.error || "تعذر جلب المشاريع.");
      }
    } catch {
      toast.error("حدث خطأ أثناء الاتصال بالخادم.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchProjectTasks = useCallback(async (projectId: string) => {
    setTasksLoading(true);
    try {
      const res = await fetch(
        `/api/ecosystem/tasks?projectId=${encodeURIComponent(projectId)}`,
        { cache: "no-store" }
      );
      const data = await res.json();
      if (data.success && Array.isArray(data.tasks)) {
        setProjectTasks(data.tasks);
      } else {
        setProjectTasks([]);
      }
    } catch {
      setProjectTasks([]);
    } finally {
      setTasksLoading(false);
    }
  }, []);

  useEffect(() => {
    const onRoleChange = () => {
      const u = getCurrentUser();
      setCurrentUser(u);
      setNewProjectOwnerId(u.id);
      setNewTaskAssigneeId(u.id);
      void fetchProjects();
    };
    queueMicrotask(onRoleChange);
    window.addEventListener("rao-role-changed", onRoleChange);
    return () => window.removeEventListener("rao-role-changed", onRoleChange);
  }, [fetchProjects]);

  useEffect(() => {
    if (!selectedProject) return;
    queueMicrotask(() => {
      setEditTitle(selectedProject.title || "");
      setEditSummary(selectedProject.summary || "");
      setEditCoverUrl(selectedProject.coverImageUrl || "");
      setConfirmDeleteId(null);
      setEditStatus(selectedProject.status);
      setEditPillar(selectedProject.pillarSlug);
      setEditOwnerId(selectedProject.ownerId || "");
      setEditStartDate(selectedProject.startDate || "");
      setEditTargetEndDate(selectedProject.targetEndDate || "");
      setEditMetrics(
        Object.entries(selectedProject.outcomesMetrics || {}).map(
          ([key, value]) => ({ key, value: String(value) })
        )
      );
      void fetchProjectTasks(selectedProject.id);
    });
  }, [selectedProject, fetchProjectTasks]);

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      if (pillarFilter !== "all" && p.pillarSlug !== pillarFilter) return false;
      if (statusFilter !== "all" && p.status !== statusFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        return (
          p.title.toLowerCase().includes(q) ||
          p.organizationName.toLowerCase().includes(q) ||
          (p.inquiryRefId || "").toLowerCase().includes(q) ||
          p.ownerName.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [projects, pillarFilter, statusFilter, searchQuery]);

  const uploadCoverImage = async (
    file: File,
    target: "new" | "edit"
  ) => {
    const setBusy =
      target === "new" ? setIsUploadingNewCover : setIsUploadingEditCover;
    const setUrl =
      target === "new" ? setNewProjectCoverUrl : setEditCoverUrl;

    setBusy(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/ecosystem/projects/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok || !data.success || !data.url) {
        toast.error(data.error || "تعذر رفع صورة المشروع.");
        return;
      }
      setUrl(String(data.url));
      toast.success("تم رفع صورة المشروع بنجاح. اضغط حفظ لاعتمادها.");
    } catch {
      toast.error("حدث خطأ أثناء رفع الصورة.");
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteProject = async (projectId: string) => {
    setIsDeletingProject(true);
    try {
      const res = await fetch(
        `/api/ecosystem/projects?id=${encodeURIComponent(projectId)}`,
        { method: "DELETE" }
      );
      const data = await res.json();
      if (!res.ok || !data.success) {
        toast.error(data.error || "تعذر حذف المشروع.");
        return;
      }
      setProjects((prev) => prev.filter((p) => p.id !== projectId));
      setSelectedProjectId(null);
      setConfirmDeleteId(null);
      toast.success("تم حذف المشروع بنجاح وتحديث الواجهة العامة.");
    } catch {
      toast.error("حدث خطأ أثناء حذف المشروع.");
    } finally {
      setIsDeletingProject(false);
    }
  };

  const handleTogglePublic = async (project: EcosystemProject) => {
    if (currentUser.role !== "super_admin") {
      toast.error("نشر أو إخفاء المشروع في الواجهة العامة محصور بالمدير العام فقط.");
      return;
    }
    const nextPublic = !project.isPublic;
    try {
      const res = await fetch("/api/ecosystem/projects", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: project.id, isPublic: nextPublic }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        toast.error(data.error || "تعذر تحديث حالة النشر.");
        return;
      }
      setProjects((prev) =>
        prev.map((p) =>
          p.id === project.id ? { ...p, isPublic: nextPublic } : p
        )
      );
      toast.success(
        nextPublic
          ? "تم نشر المشروع في صفحة مشاريعنا والواجهة الرئيسية بنجاح."
          : "تم تحويل المشروع إلى عرض داخلي فقط."
      );
    } catch {
      toast.error("حدث خطأ أثناء الاتصال بالخادم.");
    }
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsCreatingProject(true);
    try {
      const res = await fetch("/api/ecosystem/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newProjectTitle,
          pillarSlug: newProjectPillar,
          organizationId: newProjectOrgId || undefined,
          organizationName: newProjectOrgId ? undefined : newProjectOrgName,
          entityType: newProjectEntityType,
          city: newProjectCity,
          ownerId: newProjectOwnerId || null,
          summary: newProjectSummary,
          coverImageUrl:
            currentUser.role === "super_admin"
              ? newProjectCoverUrl.trim() || null
              : null,
          startDate: newProjectStart || null,
          targetEndDate: newProjectEnd || null,
          isPublic:
            currentUser.role === "super_admin" ? newProjectPublic : false,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        toast.error(data.error || "تعذر إنشاء المشروع.");
        return;
      }
      setProjects((prev) => [data.project, ...prev]);
      if (
        data.organization &&
        !organizations.some((o) => o.id === data.organization.id)
      ) {
        setOrganizations((prev) => [...prev, data.organization]);
      }
      setIsAddModalOpen(false);
      setNewProjectTitle("");
      setNewProjectOrgId("");
      setNewProjectOrgName("");
      setNewProjectSummary("");
      setNewProjectCoverUrl("");
      setNewProjectStart("");
      setNewProjectEnd("");
      setNewProjectPublic(false);
      setSelectedProjectId(data.project.id);
      toast.success("تم إنشاء المشروع بنجاح.");
    } catch {
      toast.error("تعذر الاتصال بالخادم.");
    } finally {
      setIsCreatingProject(false);
    }
  };

  const handleSaveProjectDetails = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProject) return;
    setIsSavingProject(true);

    const outcomesMetrics: Record<string, string | number> = {};
    for (const row of editMetrics) {
      const k = row.key.trim();
      const v = row.value.trim();
      if (k && v) {
        outcomesMetrics[k] = v;
      }
    }

    try {
      const res = await fetch("/api/ecosystem/projects", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: selectedProject.id,
          title: editTitle.trim() || selectedProject.title,
          status: editStatus,
          pillarSlug: editPillar,
          summary: editSummary,
          startDate: editStartDate || null,
          targetEndDate: editTargetEndDate || null,
          outcomesMetrics,
          ...(currentUser.role === "super_admin"
            ? {
                ownerId: editOwnerId || null,
                coverImageUrl: editCoverUrl.trim() || null,
              }
            : {}),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        toast.error(data.error || "تعذر حفظ تعديلات المشروع.");
        return;
      }
      setProjects((prev) =>
        prev.map((p) =>
          p.id === selectedProject.id
            ? {
                ...p,
                ...data.project,
                inquiryRefId: p.inquiryRefId,
                taskCounts: p.taskCounts,
              }
            : p
        )
      );
      toast.success("تم حفظ تفاصيل ومؤشرات المشروع.");
    } catch {
      toast.error("حدث خطأ أثناء الحفظ.");
    } finally {
      setIsSavingProject(false);
    }
  };

  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProject || !newTaskTitle.trim()) return;
    setIsAddingTask(true);
    try {
      const res = await fetch("/api/ecosystem/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectId: selectedProject.id,
          title: newTaskTitle,
          priority: newTaskPriority,
          assigneeId: newTaskAssigneeId || null,
          dueDate: newTaskDueDate || null,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        toast.error(data.error || "تعذر إضافة المهمة.");
        return;
      }
      setProjectTasks((prev) => [data.task, ...prev]);
      setProjects((prev) =>
        prev.map((p) =>
          p.id === selectedProject.id
            ? {
                ...p,
                taskCounts: {
                  ...p.taskCounts,
                  total: p.taskCounts.total + 1,
                },
              }
            : p
        )
      );
      setNewTaskTitle("");
      setNewTaskDueDate("");
      toast.success("تمت إضافة المهمة للمشروع.");
    } catch {
      toast.error("تعذر الاتصال بالخادم.");
    } finally {
      setIsAddingTask(false);
    }
  };

  const handleTaskStatusChange = async (
    task: EcosystemTask,
    nextStatus: TaskStatus
  ) => {
    try {
      const res = await fetch("/api/ecosystem/tasks", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: task.id, status: nextStatus }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        toast.error(data.error || "تعذر تحديث حالة المهمة.");
        return;
      }
      const nextTasks = projectTasks.map((t) =>
        t.id === task.id ? { ...t, status: nextStatus } : t
      );
      setProjectTasks(nextTasks);
      setProjects((prev) =>
        prev.map((p) =>
          p.id === task.projectId
            ? {
                ...p,
                taskCounts: {
                  total: nextTasks.length,
                  done: nextTasks.filter((t) => t.status === "done").length,
                  inProgress: nextTasks.filter(
                    (t) => t.status === "in_progress"
                  ).length,
                  blocked: nextTasks.filter((t) => t.status === "blocked")
                    .length,
                },
              }
            : p
        )
      );
      toast.success("تم تحديث حالة المهمة.");
    } catch {
      toast.error("تعذر الاتصال بالخادم.");
    }
  };

  const canManage =
    currentUser.role === "super_admin" ||
    currentUser.role === "sector_manager";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E2ECF5] bg-white p-6 md:flex-row md:items-center">
        <div>
          <div className="mb-1 flex flex-wrap items-center gap-2.5">
            <h1 className="flex items-center gap-2 text-2xl font-bold text-[#163063]">
              <FolderKanban className="size-6 text-[#2360A5]" />
              <span>إدارة المشاريع والمهام التنفيذية</span>
            </h1>
            <Badge
              variant="secondary"
              className="border border-[#2360A5]/20 bg-[#2360A5]/10 px-2.5 py-0.5 text-xs font-semibold text-[#2360A5]"
            >
              <span dir="ltr" className="inline-block font-mono tabular-nums">
                {projects.length}
              </span>{" "}
              مشروع
            </Badge>
          </div>
          <p className="text-sm text-[#475569]">
            متابعة المشاريع المحوّلة والمباشرة، إدارة المهام المرتبطة، والتحكم
            بالمشاريع المنشورة في الواجهة العامة.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            asChild
            variant="outline"
            className="border-[#CBD5E1] bg-white text-[#163063] hover:bg-[#F2F8FC]"
          >
            <Link href="/projects" target="_blank">
              <span>معاينة صفحة مشاريعنا</span>
              <ExternalLink className="size-3.5" />
            </Link>
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={fetchProjects}
            disabled={isLoading}
            className="border-[#CBD5E1] bg-white text-[#163063] hover:bg-[#F2F8FC]"
          >
            <RefreshCw className={cn("size-4", isLoading && "animate-spin")} />
            <span>تحديث</span>
          </Button>
          {canManage && !migrationPendingMsg && (
            <Button
              type="button"
              onClick={() => setIsAddModalOpen(true)}
              className="bg-[#163063] text-white hover:bg-[#2360A5]"
            >
              <Plus className="size-4" />
              <span>مشروع جديد</span>
            </Button>
          )}
        </div>
      </div>

      {/* Migration Pending / Access Denied Banners */}
      {migrationPendingMsg && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-amber-500/30 bg-amber-50 p-5 text-sm text-amber-900"
        >
          <AlertTriangle className="mt-0.5 size-5 shrink-0 text-amber-600" />
          <div className="space-y-1">
            <p className="font-bold">ترحيل قاعدة البيانات مطلوب</p>
            <p className="leading-relaxed">{migrationPendingMsg}</p>
          </div>
        </div>
      )}

      {accessDeniedMsg && (
        <div
          role="alert"
          className="rounded-2xl border border-[#E2ECF5] bg-white p-8 text-center text-sm text-[#475569]"
        >
          {accessDeniedMsg}
        </div>
      )}

      {/* KPI Strip */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: "إجمالي المشاريع",
            value: projects.length,
            hint: "مشاريع مباشرة ومحوّلة من الـ CRM",
            color: "text-[#163063]",
          },
          {
            label: "قيد التخطيط والتنفيذ",
            value: projects.filter(
              (p) =>
                p.status === "planning" ||
                p.status === "active" ||
                p.status === "review"
            ).length,
            hint: "مشاريع تشغيلية نشطة",
            color: "text-[#2360A5]",
          },
          {
            label: "المشاريع المكتملة",
            value: projects.filter((p) => p.status === "completed").length,
            hint: "مغلقة وموثقة الأثر",
            color: "text-emerald-700",
          },
          {
            label: "معروضة بالموقع العام",
            value: projects.filter((p) => p.isPublic).length,
            hint: "تظهر في قسم النماذج والممكنات",
            color: "text-[#47A3B8]",
          },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-2xl border border-[#E2ECF5] bg-white p-6"
          >
            <p className="text-xs font-medium text-[#475569]">{kpi.label}</p>
            <p
              className={cn(
                "mt-2 font-mono text-3xl font-bold tabular-nums",
                kpi.color
              )}
            >
              <span dir="ltr" className="inline-block whitespace-nowrap">
                {isLoading ? "—" : kpi.value}
              </span>
            </p>
            <p className="mt-2 text-xs text-[#475569]">{kpi.hint}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#E2ECF5] bg-white p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:w-80">
          <Search className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-[#475569]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث بعنوان المشروع، الجهة، أو الرقم المرجعي..."
            className="h-10 w-full rounded-xl border border-[#CBD5E1] bg-white pr-10 pl-3.5 text-xs text-[#163063] placeholder:text-[#475569]/60 focus-visible:border-[#2360A5] focus-visible:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={pillarFilter}
            onChange={(e) => setPillarFilter(e.target.value)}
            aria-label="تصفية حسب الركيزة"
            className="h-9 rounded-xl border border-[#E2ECF5] bg-[#F8FAFC] px-3 text-xs font-medium text-[#163063]"
          >
            <option value="all">كل الركائز الأربع</option>
            {ECOSYSTEM_PILLAR_OPTIONS.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.shortLabel}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="تصفية حسب الحالة"
            className="h-9 rounded-xl border border-[#E2ECF5] bg-[#F8FAFC] px-3 text-xs font-medium text-[#163063]"
          >
            <option value="all">كل الحالات</option>
            {Object.entries(PROJECT_STATUS_META).map(([key, meta]) => (
              <option key={key} value={key}>
                {meta.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Projects Table */}
      <div className="overflow-hidden rounded-2xl border border-[#E2ECF5] bg-white">
        {isLoading ? (
          <div className="p-12 text-center text-sm text-[#475569]">
            جاري تحميل المشاريع...
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="p-12 text-center text-sm text-[#475569]">
            {migrationPendingMsg
              ? "بانتظار تطبيق ملف الترحيل في Supabase."
              : "لا توجد مشاريع مطابقة حالياً. يمكنك إنشاء مشروع جديد أو تحويل طلب معتمد من صفحة طلبات المشاريع."}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-right text-sm">
              <thead className="border-b border-[#E2ECF5] bg-[#F8FAFC] text-xs font-semibold text-[#475569]">
                <tr className="h-12">
                  <th className="px-4 py-3.5">المشروع / الجهة</th>
                  <th className="px-4 py-3.5">الركيزة</th>
                  <th className="px-4 py-3.5">المالك</th>
                  <th className="px-4 py-3.5">الحالة</th>
                  <th className="px-4 py-3.5">المهام</th>
                  <th className="px-4 py-3.5">النشر العام</th>
                  <th className="px-4 py-3.5 text-center">التفاصيل</th>
                </tr>
              </thead>
              <tbody>
                {filteredProjects.map((proj) => {
                  const statusMeta = PROJECT_STATUS_META[proj.status];
                  const pct =
                    proj.taskCounts.total > 0
                      ? Math.round(
                          (proj.taskCounts.done / proj.taskCounts.total) * 100
                        )
                      : 0;

                  return (
                    <tr
                      key={proj.id}
                      className="min-h-12 border-b border-[#E2ECF5] transition-colors last:border-b-0 hover:bg-[#F8FAFC]"
                    >
                      <td className="px-4 py-3.5">
                        <button
                          type="button"
                          onClick={() => setSelectedProjectId(proj.id)}
                          className="text-right font-semibold text-[#163063] hover:text-[#2360A5] hover:underline"
                        >
                          {proj.title}
                        </button>
                        <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-[#475569]">
                          <span className="inline-flex items-center gap-1">
                            <Building2 className="size-3 text-[#47A3B8]" />
                            {proj.organizationName}
                          </span>
                          {proj.inquiryRefId && (
                            <span
                              dir="ltr"
                              className="inline-block whitespace-nowrap rounded border border-[#E2ECF5] bg-[#F2F8FC] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#2360A5]"
                            >
                              {proj.inquiryRefId}
                            </span>
                          )}
                        </div>
                      </td>

                      <td className="px-4 py-3.5 text-xs text-[#1E293B]">
                        {getPillarShort(proj.pillarSlug)}
                      </td>

                      <td className="px-4 py-3.5 text-xs text-[#475569]">
                        {proj.ownerName}
                      </td>

                      <td className="px-4 py-3.5">
                        <Badge
                          variant="secondary"
                          className={cn(
                            "border px-2.5 py-0.5 text-xs font-medium",
                            statusMeta.className
                          )}
                        >
                          {statusMeta.label}
                        </Badge>
                      </td>

                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2">
                          <span
                            dir="ltr"
                            className="inline-block whitespace-nowrap font-mono text-xs font-semibold text-[#163063] tabular-nums"
                          >
                            {proj.taskCounts.done}/{proj.taskCounts.total}
                          </span>
                          <div className="h-1.5 w-16 overflow-hidden rounded-full bg-[#E2ECF5]">
                            <div
                              className="h-full rounded-full bg-[#47A3B8]"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-3.5">
                        {currentUser.role === "super_admin" ? (
                          <button
                            type="button"
                            onClick={() => handleTogglePublic(proj)}
                            className={cn(
                              "inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors",
                              proj.isPublic
                                ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20"
                                : "border-[#E2ECF5] bg-white text-[#475569] hover:bg-[#F2F8FC]"
                            )}
                          >
                            {proj.isPublic ? (
                              <>
                                <Eye className="size-3.5" />
                                <span>منشور</span>
                              </>
                            ) : (
                              <>
                                <EyeOff className="size-3.5" />
                                <span>داخلي</span>
                              </>
                            )}
                          </button>
                        ) : (
                          <span
                            className={cn(
                              "inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium",
                              proj.isPublic
                                ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-700"
                                : "border-[#E2ECF5] bg-white text-[#475569]"
                            )}
                          >
                            {proj.isPublic ? (
                              <>
                                <Eye className="size-3.5" />
                                <span>منشور</span>
                              </>
                            ) : (
                              <>
                                <EyeOff className="size-3.5" />
                                <span>داخلي</span>
                              </>
                            )}
                          </span>
                        )}
                      </td>

                      <td className="px-4 py-3.5 text-center">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedProjectId(proj.id)}
                          className="border-[#CBD5E1] bg-white text-xs text-[#163063] hover:bg-[#F2F8FC]"
                        >
                          <ClipboardList className="size-3.5" />
                          <span>إدارة</span>
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Project Detail + Tasks Drawer Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1D2B]/40 p-4 backdrop-blur-[1px]">
          <div className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#E2ECF5] bg-white shadow-xl">
            <div className="flex shrink-0 items-center justify-between border-b border-[#E2ECF5] bg-[#163063] px-6 py-4 text-white">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-base font-bold">
                    {selectedProject.title}
                  </h2>
                  {selectedProject.inquiryRefId && (
                    <span
                      dir="ltr"
                      className="inline-block whitespace-nowrap rounded bg-white/15 px-2 py-0.5 font-mono text-[11px] font-semibold"
                    >
                      {selectedProject.inquiryRefId}
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-xs text-white/75">
                  {selectedProject.organizationName} •{" "}
                  {getPillarTitle(selectedProject.pillarSlug)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProjectId(null)}
                aria-label="إغلاق"
                className="rounded-lg p-1.5 text-white/80 hover:bg-white/10 hover:text-white"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="grid flex-1 grid-cols-1 gap-6 overflow-y-auto p-6 lg:grid-cols-12">
              {/* Right column: Project details & outcomes */}
              <form
                onSubmit={handleSaveProjectDetails}
                className="space-y-4 lg:col-span-5"
              >
                <h3 className="text-sm font-bold text-[#163063]">
                  بيانات المشروع والمخرجات
                </h3>

                <div className="text-xs">
                  <label className="mb-1 block font-semibold text-[#163063]">
                    عنوان المشروع
                  </label>
                  <input
                    type="text"
                    required
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className={INPUT_CLASS}
                  />
                </div>

                {currentUser.role === "super_admin" && (
                  <div className="space-y-2 rounded-xl border border-[#E2ECF5] bg-[#F2F8FC]/60 p-3.5 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 font-semibold text-[#163063]">
                        <ImagePlus className="size-3.5 text-[#2360A5]" />
                        <span>صورة عرض المشروع (للواجهة العامة)</span>
                      </span>
                      <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#163063] hover:bg-[#F2F8FC]">
                        <Upload className="size-3" />
                        <span>
                          {isUploadingEditCover ? "جاري الرفع..." : "رفع صورة"}
                        </span>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          disabled={isUploadingEditCover}
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) void uploadCoverImage(f, "edit");
                            e.target.value = "";
                          }}
                          className="sr-only"
                        />
                      </label>
                    </div>

                    {editCoverUrl ? (
                      <div className="space-y-2">
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#E2ECF5] bg-white">
                          <img
                            src={editCoverUrl}
                            alt={editTitle || "صورة المشروع"}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate font-mono text-[10px] text-[#475569]">
                            {editCoverUrl}
                          </span>
                          <button
                            type="button"
                            onClick={() => setEditCoverUrl("")}
                            className="shrink-0 text-[11px] font-semibold text-red-600 hover:underline"
                          >
                            إزالة الصورة
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-[11px] text-[#475569]">
                        JPG / PNG / WebP حتى 5 ميجابايت (أبعاد مفضلة 16:10).
                      </p>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="mb-1 block font-semibold text-[#163063]">
                      الحالة
                    </label>
                    <select
                      value={editStatus}
                      onChange={(e) =>
                        setEditStatus(e.target.value as ProjectStatus)
                      }
                      className={INPUT_CLASS}
                    >
                      {Object.entries(PROJECT_STATUS_META).map(([k, meta]) => (
                        <option key={k} value={k}>
                          {meta.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold text-[#163063]">
                      الركيزة
                    </label>
                    <select
                      value={editPillar}
                      onChange={(e) =>
                        setEditPillar(e.target.value as PillarSlug)
                      }
                      className={INPUT_CLASS}
                    >
                      {ECOSYSTEM_PILLAR_OPTIONS.map((p) => (
                        <option key={p.slug} value={p.slug}>
                          {p.shortLabel}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {currentUser.role === "super_admin" && (
                  <div className="text-xs">
                    <label className="mb-1 block font-semibold text-[#163063]">
                      مالك المشروع
                    </label>
                    <select
                      value={editOwnerId}
                      onChange={(e) => setEditOwnerId(e.target.value)}
                      className={INPUT_CLASS}
                    >
                      <option value="">غير مسند</option>
                      {staffOptions.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="mb-1 block font-semibold text-[#163063]">
                      تاريخ البدء
                    </label>
                    <input
                      type="date"
                      dir="ltr"
                      value={editStartDate}
                      onChange={(e) => setEditStartDate(e.target.value)}
                      className={cn(INPUT_CLASS, "font-mono text-right")}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold text-[#163063]">
                      التاريخ المستهدف
                    </label>
                    <input
                      type="date"
                      dir="ltr"
                      value={editTargetEndDate}
                      onChange={(e) => setEditTargetEndDate(e.target.value)}
                      className={cn(INPUT_CLASS, "font-mono text-right")}
                    />
                  </div>
                </div>

                <div className="text-xs">
                  <label className="mb-1 block font-semibold text-[#163063]">
                    ملخص المشروع
                  </label>
                  <textarea
                    rows={3}
                    value={editSummary}
                    onChange={(e) => setEditSummary(e.target.value)}
                    className="w-full rounded-xl border border-[#CBD5E1] bg-white p-3 text-sm text-[#163063] focus-visible:border-[#2360A5] focus-visible:outline-none"
                  />
                </div>

                {/* Outcomes Metrics JSONB editor */}
                <div className="space-y-2 rounded-xl border border-[#E2ECF5] bg-[#F2F8FC]/60 p-3.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[#163063]">
                      مؤشرات الأثر والنتائج (تظهر بالعرض العام)
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setEditMetrics((prev) => [
                          ...prev,
                          { key: "", value: "" },
                        ])
                      }
                      className="text-xs font-semibold text-[#2360A5] hover:underline"
                    >
                      + إضافة مؤشر
                    </button>
                  </div>
                  {editMetrics.length === 0 ? (
                    <p className="text-[11px] text-[#475569]">
                      لا توجد مؤشرات مضافة بعد (مثال: المستفيدون = 120).
                    </p>
                  ) : (
                    editMetrics.map((m, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <input
                          type="text"
                          placeholder="اسم المؤشر"
                          value={m.key}
                          onChange={(e) =>
                            setEditMetrics((prev) =>
                              prev.map((row, i) =>
                                i === idx
                                  ? { ...row, key: e.target.value }
                                  : row
                              )
                            )
                          }
                          className="h-9 flex-1 rounded-lg border border-[#CBD5E1] bg-white px-2.5 text-xs text-[#163063]"
                        />
                        <input
                          type="text"
                          placeholder="القيمة"
                          value={m.value}
                          onChange={(e) =>
                            setEditMetrics((prev) =>
                              prev.map((row, i) =>
                                i === idx
                                  ? { ...row, value: e.target.value }
                                  : row
                              )
                            )
                          }
                          className="h-9 w-24 rounded-lg border border-[#CBD5E1] bg-white px-2.5 font-mono text-xs text-[#163063]"
                        />
                        <button
                          type="button"
                          aria-label="حذف المؤشر"
                          onClick={() =>
                            setEditMetrics((prev) =>
                              prev.filter((_, i) => i !== idx)
                            )
                          }
                          className="rounded-lg p-1.5 text-[#475569] hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </div>
                    ))
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="flex items-center gap-2">
                    {currentUser.role === "super_admin" ? (
                      <button
                        type="button"
                        onClick={() => handleTogglePublic(selectedProject)}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold",
                          selectedProject.isPublic
                            ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-700"
                            : "border-[#CBD5E1] bg-white text-[#475569]"
                        )}
                      >
                        {selectedProject.isPublic ? (
                          <>
                            <Eye className="size-3.5" />
                            <span>منشور في مشاريعنا</span>
                          </>
                        ) : (
                          <>
                            <EyeOff className="size-3.5" />
                            <span>داخلي فقط</span>
                          </>
                        )}
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2ECF5] bg-[#F8FAFC] px-3 py-2 text-xs text-[#475569]">
                        {selectedProject.isPublic ? "منشور" : "داخلي فقط"}
                      </span>
                    )}

                    {currentUser.role === "super_admin" &&
                      (confirmDeleteId === selectedProject.id ? (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={isDeletingProject}
                            onClick={() =>
                              handleDeleteProject(selectedProject.id)
                            }
                            className="inline-flex items-center gap-1 rounded-xl border border-red-600 bg-red-600 px-3 py-2 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                          >
                            <Trash2 className="size-3.5" />
                            <span>
                              {isDeletingProject ? "جاري الحذف..." : "تأكيد الحذف"}
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="rounded-xl border border-[#CBD5E1] bg-white px-2.5 py-2 text-xs text-[#475569] hover:bg-[#F8FAFC]"
                          >
                            إلغاء
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(selectedProject.id)}
                          className="inline-flex items-center gap-1 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
                        >
                          <Trash2 className="size-3.5" />
                          <span>حذف</span>
                        </button>
                      ))}
                  </div>

                  <Button
                    type="submit"
                    disabled={isSavingProject}
                    className="bg-[#163063] text-white hover:bg-[#2360A5]"
                  >
                    {isSavingProject ? "جاري الحفظ..." : "حفظ التعديلات"}
                  </Button>
                </div>
              </form>

              {/* Left column: Linked Tasks */}
              <div className="space-y-4 border-t border-[#E2ECF5] pt-6 lg:col-span-7 lg:border-t-0 lg:border-r lg:pt-0 lg:pr-6">
                <div className="flex items-center justify-between">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-[#163063]">
                    <CheckCircle2 className="size-4 text-[#47A3B8]" />
                    <span>المهام المرتبطة بالمشروع</span>
                  </h3>
                  <span
                    dir="ltr"
                    className="inline-block whitespace-nowrap rounded-full border border-[#E2ECF5] bg-[#F2F8FC] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#163063]"
                  >
                    {projectTasks.filter((t) => t.status === "done").length}/
                    {projectTasks.length}
                  </span>
                </div>

                {/* Add task inline */}
                <form
                  onSubmit={handleAddTask}
                  className="space-y-2.5 rounded-xl border border-[#E2ECF5] bg-[#F8FAFC] p-3.5 text-xs"
                >
                  <input
                    type="text"
                    required
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    placeholder="عنوان مهمة جديدة..."
                    className={INPUT_CLASS}
                  />
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    <select
                      value={newTaskPriority}
                      onChange={(e) =>
                        setNewTaskPriority(e.target.value as TaskPriority)
                      }
                      className="h-9 rounded-lg border border-[#CBD5E1] bg-white px-2.5 text-xs text-[#163063]"
                    >
                      {Object.entries(TASK_PRIORITY_META).map(([k, meta]) => (
                        <option key={k} value={k}>
                          أولوية: {meta.label}
                        </option>
                      ))}
                    </select>
                    <select
                      value={newTaskAssigneeId}
                      onChange={(e) => setNewTaskAssigneeId(e.target.value)}
                      className="h-9 rounded-lg border border-[#CBD5E1] bg-white px-2.5 text-xs text-[#163063]"
                    >
                      <option value="">غير مسندة</option>
                      {staffOptions.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                    <input
                      type="date"
                      dir="ltr"
                      value={newTaskDueDate}
                      onChange={(e) => setNewTaskDueDate(e.target.value)}
                      className="h-9 rounded-lg border border-[#CBD5E1] bg-white px-2.5 font-mono text-xs text-[#163063]"
                    />
                  </div>
                  <div className="flex justify-end">
                    <Button
                      type="submit"
                      size="sm"
                      disabled={isAddingTask || !newTaskTitle.trim()}
                      className="bg-[#163063] text-white hover:bg-[#2360A5]"
                    >
                      <Plus className="size-3.5" />
                      <span>{isAddingTask ? "جاري الإضافة..." : "إضافة مهمة"}</span>
                    </Button>
                  </div>
                </form>

                {/* Tasks list */}
                {tasksLoading ? (
                  <p className="py-6 text-center text-xs text-[#475569]">
                    جاري تحميل المهام...
                  </p>
                ) : projectTasks.length === 0 ? (
                  <p className="rounded-xl border border-dashed border-[#CBD5E1] py-8 text-center text-xs text-[#475569]">
                    لا توجد مهام مسجلة لهذا المشروع بعد.
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {projectTasks.map((task) => {
                      const pMeta = TASK_PRIORITY_META[task.priority];
                      return (
                        <div
                          key={task.id}
                          className="flex flex-col justify-between gap-3 rounded-xl border border-[#E2ECF5] bg-white p-3.5 sm:flex-row sm:items-center"
                        >
                          <div className="space-y-1">
                            <p
                              className={cn(
                                "text-sm font-semibold text-[#163063]",
                                task.status === "done" &&
                                  "line-through opacity-65"
                              )}
                            >
                              {task.title}
                            </p>
                            <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#475569]">
                              <span
                                className={cn(
                                  "rounded-full border px-2 py-0.5 font-medium",
                                  pMeta.className
                                )}
                              >
                                {pMeta.label}
                              </span>
                              <span>المسند إليه: {task.assigneeName}</span>
                              {task.dueDate && (
                                <span
                                  dir="ltr"
                                  className="inline-block whitespace-nowrap font-mono"
                                >
                                  {task.dueDate}
                                </span>
                              )}
                              {task.meetingDecisionId && (
                                <span className="inline-flex items-center gap-1 rounded-full border border-[#47A3B8]/30 bg-[#47A3B8]/10 px-2 py-0.5 font-semibold text-[#163063]">
                                  <Sparkles className="size-3 text-[#47A3B8]" />
                                  <span>من قرار اجتماع</span>
                                </span>
                              )}
                            </div>
                          </div>

                          <select
                            value={task.status}
                            onChange={(e) =>
                              handleTaskStatusChange(
                                task,
                                e.target.value as TaskStatus
                              )
                            }
                            className={cn(
                              "h-8 shrink-0 rounded-lg border px-2.5 text-xs font-medium",
                              TASK_STATUS_META[task.status].className
                            )}
                          >
                            {Object.entries(TASK_STATUS_META).map(
                              ([k, meta]) => (
                                <option key={k} value={k}>
                                  {meta.label}
                                </option>
                              )
                            )}
                          </select>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create Project Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1D2B]/40 p-4 backdrop-blur-[1px]">
          <div className="flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-[#E2ECF5] bg-white shadow-xl">
            <div className="flex shrink-0 items-center justify-between border-b border-[#E2ECF5] bg-[#163063] px-6 py-4 text-white">
              <h2 className="text-sm font-semibold">إنشاء مشروع تنفيذي جديد</h2>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                aria-label="إغلاق"
                className="rounded-lg p-1 text-white/80 hover:bg-white/10 hover:text-white"
              >
                <X className="size-5" />
              </button>
            </div>

            <form
              onSubmit={handleCreateProject}
              className="space-y-4 overflow-y-auto p-6 text-xs"
            >
              <div>
                <label className="mb-1.5 block font-semibold text-[#163063]">
                  عنوان المشروع *
                </label>
                <input
                  type="text"
                  required
                  value={newProjectTitle}
                  onChange={(e) => setNewProjectTitle(e.target.value)}
                  placeholder="مثال: بناء المنصة الرقمية لجمعية..."
                  className={INPUT_CLASS}
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block font-semibold text-[#163063]">
                    الركيزة التنفيذية *
                  </label>
                  <select
                    value={newProjectPillar}
                    onChange={(e) =>
                      setNewProjectPillar(e.target.value as PillarSlug)
                    }
                    className={INPUT_CLASS}
                  >
                    {ECOSYSTEM_PILLAR_OPTIONS.map((p) => (
                      <option key={p.slug} value={p.slug}>
                        {p.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block font-semibold text-[#163063]">
                    مالك المشروع
                  </label>
                  <select
                    value={newProjectOwnerId}
                    disabled={currentUser.role !== "super_admin"}
                    onChange={(e) => setNewProjectOwnerId(e.target.value)}
                    className={cn(INPUT_CLASS, "disabled:opacity-70")}
                  >
                    {staffOptions.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {organizations.length > 0 && (
                <div>
                  <label className="mb-1.5 block font-semibold text-[#163063]">
                    جهة شريكة قائمة (اختياري)
                  </label>
                  <select
                    value={newProjectOrgId}
                    onChange={(e) => setNewProjectOrgId(e.target.value)}
                    className={INPUT_CLASS}
                  >
                    <option value="">+ تسجيل جهة شريكة جديدة</option>
                    {organizations.map((org) => (
                      <option key={org.id} value={org.id}>
                        {org.name} ({org.city})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {!newProjectOrgId && (
                <div className="grid grid-cols-1 gap-3 rounded-xl border border-[#E2ECF5] bg-[#F8FAFC] p-3.5 sm:grid-cols-3">
                  <div className="sm:col-span-2">
                    <label className="mb-1 block font-semibold text-[#163063]">
                      اسم الجهة الجديدة *
                    </label>
                    <input
                      type="text"
                      required
                      value={newProjectOrgName}
                      onChange={(e) => setNewProjectOrgName(e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold text-[#163063]">
                      المدينة
                    </label>
                    <input
                      type="text"
                      value={newProjectCity}
                      onChange={(e) => setNewProjectCity(e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="mb-1 block font-semibold text-[#163063]">
                      نوع الجهة
                    </label>
                    <select
                      value={newProjectEntityType}
                      onChange={(e) => setNewProjectEntityType(e.target.value)}
                      className={INPUT_CLASS}
                    >
                      {Object.entries(ENTITY_TYPE_LABELS).map(([k, label]) => (
                        <option key={k} value={k}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block font-semibold text-[#163063]">
                    تاريخ البدء
                  </label>
                  <input
                    type="date"
                    dir="ltr"
                    value={newProjectStart}
                    onChange={(e) => setNewProjectStart(e.target.value)}
                    className={cn(INPUT_CLASS, "font-mono text-right")}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-semibold text-[#163063]">
                    التاريخ المستهدف
                  </label>
                  <input
                    type="date"
                    dir="ltr"
                    value={newProjectEnd}
                    onChange={(e) => setNewProjectEnd(e.target.value)}
                    className={cn(INPUT_CLASS, "font-mono text-right")}
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block font-semibold text-[#163063]">
                  ملخص نطاق العمل
                </label>
                <textarea
                  rows={3}
                  value={newProjectSummary}
                  onChange={(e) => setNewProjectSummary(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] bg-white p-3 text-sm text-[#163063] focus-visible:border-[#2360A5] focus-visible:outline-none"
                />
              </div>

              {currentUser.role === "super_admin" && (
                <>
                  <div className="space-y-2 rounded-xl border border-[#E2ECF5] bg-[#F2F8FC]/60 p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 font-semibold text-[#163063]">
                        <ImagePlus className="size-3.5 text-[#2360A5]" />
                        <span>صورة عرض المشروع (اختياري)</span>
                      </span>
                      <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#163063] hover:bg-[#F2F8FC]">
                        <Upload className="size-3" />
                        <span>
                          {isUploadingNewCover ? "جاري الرفع..." : "رفع صورة"}
                        </span>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          disabled={isUploadingNewCover}
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) void uploadCoverImage(f, "new");
                            e.target.value = "";
                          }}
                          className="sr-only"
                        />
                      </label>
                    </div>
                    {newProjectCoverUrl ? (
                      <div className="space-y-2">
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#E2ECF5] bg-white">
                          <img
                            src={newProjectCoverUrl}
                            alt="معاينة صورة المشروع"
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => setNewProjectCoverUrl("")}
                          className="text-[11px] font-semibold text-red-600 hover:underline"
                        >
                          إزالة الصورة
                        </button>
                      </div>
                    ) : (
                      <p className="text-[11px] text-[#475569]">
                        JPG / PNG / WebP حتى 5 ميجابايت.
                      </p>
                    )}
                  </div>

                  <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#E2ECF5] bg-[#F2F8FC]/60 p-3 text-xs text-[#163063]">
                    <input
                      type="checkbox"
                      checked={newProjectPublic}
                      onChange={(e) => setNewProjectPublic(e.target.checked)}
                      className="size-4 rounded border-[#CBD5E1]"
                    />
                    <span>إظهار المشروع في صفحة مشاريعنا والواجهة الرئيسية</span>
                  </label>
                </>
              )}

              <div className="flex items-center justify-end gap-2 border-t border-[#E2ECF5] pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsAddModalOpen(false)}
                >
                  إلغاء
                </Button>
                <Button
                  type="submit"
                  disabled={isCreatingProject}
                  className="bg-[#163063] text-white hover:bg-[#2360A5]"
                >
                  {isCreatingProject ? "جاري الحفظ..." : "إنشاء المشروع"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function DashboardProjectsPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-2xl border border-[#E2ECF5] bg-white p-12 text-center text-sm text-[#475569]">
          جاري تحميل مساحة المشاريع والمهام...
        </div>
      }
    >
      <ProjectsWorkspaceInner />
    </Suspense>
  );
}
