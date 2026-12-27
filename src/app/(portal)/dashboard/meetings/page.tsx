"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowUpRight,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  FolderKanban,
  Plus,
  RefreshCw,
  Search,
  Users,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { DEMO_USERS, getCurrentUser, UserProfile } from "@/data/portalAuth";
import {
  DECISION_STATUS_META,
  DecisionStatus,
  EcosystemDecision,
  EcosystemMeeting,
  EcosystemStaffOption,
  MEETING_STATUS_META,
  MeetingStatus,
} from "@/lib/ecosystem/schemas";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const INPUT_CLASS =
  "h-10 w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 text-sm text-[#163063] placeholder:text-[#475569]/60 focus-visible:border-[#2360A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4]/40";

interface ProjectOption {
  id: string;
  title: string;
}

function formatMeetingDate(iso: string): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toISOString().slice(0, 16).replace("T", " ");
}

function toDatetimeLocalValue(iso?: string): string {
  const d = iso ? new Date(iso) : new Date(Date.now() + 60 * 60 * 1000);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export default function DashboardMeetingsPage() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<UserProfile>(
    DEMO_USERS.super_admin
  );
  const [meetings, setMeetings] = useState<EcosystemMeeting[]>([]);
  const [projectOptions, setProjectOptions] = useState<ProjectOption[]>([]);
  const [staffOptions, setStaffOptions] = useState<EcosystemStaffOption[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [migrationPendingMsg, setMigrationPendingMsg] = useState<string | null>(
    null
  );
  const [accessDeniedMsg, setAccessDeniedMsg] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Schedule meeting modal
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newProjectId, setNewProjectId] = useState("");
  const [newMeetingDate, setNewMeetingDate] = useState("");
  const [newAgenda, setNewAgenda] = useState("");
  const [newAttendeeEmails, setNewAttendeeEmails] = useState<string[]>([]);
  const [isCreating, setIsCreating] = useState(false);

  // Selected meeting detail modal
  const [selectedMeetingId, setSelectedMeetingId] = useState<string | null>(
    null
  );
  const [editMinutes, setEditMinutes] = useState("");
  const [editAgenda, setEditAgenda] = useState("");
  const [editStatus, setEditStatus] = useState<MeetingStatus>("scheduled");
  const [editProjectId, setEditProjectId] = useState("");
  const [isSavingMeeting, setIsSavingMeeting] = useState(false);

  // Add decision form
  const [newDecisionText, setNewDecisionText] = useState("");
  const [newDecisionOwnerId, setNewDecisionOwnerId] = useState("");
  const [newDecisionDueDate, setNewDecisionDueDate] = useState("");
  const [isAddingDecision, setIsAddingDecision] = useState(false);

  // Inline project picker when converting a decision from a meeting without project_id
  const [convertingDecisionId, setConvertingDecisionId] = useState<
    string | null
  >(null);
  const [pickerDecisionId, setPickerDecisionId] = useState<string | null>(null);
  const [pickerProjectId, setPickerProjectId] = useState("");

  const selectedMeeting = useMemo(
    () => meetings.find((m) => m.id === selectedMeetingId) ?? null,
    [meetings, selectedMeetingId]
  );

  const fetchMeetings = useCallback(async () => {
    setIsLoading(true);
    setMigrationPendingMsg(null);
    setAccessDeniedMsg(null);
    try {
      const res = await fetch("/api/ecosystem/meetings", { cache: "no-store" });
      const data = await res.json();
      if (res.status === 401 || res.status === 403) {
        setMeetings([]);
        setAccessDeniedMsg(
          data.error || "لا تملك صلاحية الوصول إلى وحدة الاجتماعات والقرارات."
        );
        return;
      }
      if (res.status === 503 && data.migrationPending) {
        setMeetings([]);
        setMigrationPendingMsg(data.error);
        return;
      }
      if (data.success) {
        setMeetings(data.meetings || []);
        setProjectOptions(data.projectOptions || []);
        setStaffOptions(data.staffOptions || []);
      } else {
        toast.error(data.error || "تعذر جلب الاجتماعات.");
      }
    } catch {
      toast.error("حدث خطأ أثناء الاتصال بالخادم.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const onRoleChange = () => {
      const u = getCurrentUser();
      setCurrentUser(u);
      setNewMeetingDate(toDatetimeLocalValue());
      setNewDecisionOwnerId(u.id);
      void fetchMeetings();
    };
    queueMicrotask(onRoleChange);
    window.addEventListener("rao-role-changed", onRoleChange);
    return () => window.removeEventListener("rao-role-changed", onRoleChange);
  }, [fetchMeetings]);

  useEffect(() => {
    if (!selectedMeeting) return;
    queueMicrotask(() => {
      setEditMinutes(selectedMeeting.minutes || "");
      setEditAgenda(selectedMeeting.agenda || "");
      setEditStatus(selectedMeeting.status);
      setEditProjectId(selectedMeeting.projectId || "");
      setPickerDecisionId(null);
    });
  }, [selectedMeeting]);

  const filteredMeetings = useMemo(() => {
    return meetings.filter((m) => {
      if (statusFilter !== "all" && m.status !== statusFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        return (
          m.title.toLowerCase().includes(q) ||
          m.projectTitle.toLowerCase().includes(q) ||
          m.organizerName.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [meetings, statusFilter, searchQuery]);

  const totalDecisions = meetings.reduce(
    (acc, m) => acc + m.decisions.length,
    0
  );
  const convertedDecisions = meetings.reduce(
    (acc, m) => acc + m.decisions.filter((d) => d.convertedTaskId).length,
    0
  );

  const toggleAttendeeEmail = (email: string) => {
    setNewAttendeeEmails((prev) =>
      prev.includes(email) ? prev.filter((e) => e !== email) : [...prev, email]
    );
  };

  const handleCreateMeeting = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsCreating(true);
    try {
      const attendees = newAttendeeEmails.map((email) => {
        const staff = staffOptions.find((s) => s.email === email);
        return staff
          ? { id: staff.id, name: staff.name, email: staff.email }
          : email;
      });
      const res = await fetch("/api/ecosystem/meetings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newTitle,
          projectId: newProjectId || null,
          meetingDate: new Date(newMeetingDate).toISOString(),
          agenda: newAgenda,
          attendees,
          status: "scheduled",
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        toast.error(data.error || "تعذر جدولة الاجتماع.");
        return;
      }
      setMeetings((prev) => [data.meeting, ...prev]);
      setIsCreateOpen(false);
      setNewTitle("");
      setNewProjectId("");
      setNewAgenda("");
      setNewAttendeeEmails([]);
      setSelectedMeetingId(data.meeting.id);
      toast.success("تم جدولة الاجتماع بنجاح.");
    } catch {
      toast.error("حدث خطأ أثناء الاتصال بالخادم.");
    } finally {
      setIsCreating(false);
    }
  };

  const handleSaveMeetingMinutes = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMeeting) return;
    setIsSavingMeeting(true);
    try {
      const res = await fetch("/api/ecosystem/meetings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: selectedMeeting.id,
          agenda: editAgenda,
          minutes: editMinutes,
          status: editStatus,
          projectId: editProjectId || null,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        toast.error(data.error || "تعذر حفظ المحضر.");
        return;
      }
      const nextProjTitle = editProjectId
        ? projectOptions.find((p) => p.id === editProjectId)?.title ||
          "مشروع مرتبط"
        : "اجتماع عام / تنسيقي";
      setMeetings((prev) =>
        prev.map((m) =>
          m.id === selectedMeeting.id
            ? {
                ...m,
                agenda: editAgenda,
                minutes: editMinutes,
                status: editStatus,
                projectId: editProjectId || null,
                projectTitle: nextProjTitle,
              }
            : m
        )
      );
      toast.success("تم حفظ محضر الاجتماع وبياناته.");
    } catch {
      toast.error("حدث خطأ أثناء الحفظ.");
    } finally {
      setIsSavingMeeting(false);
    }
  };

  const handleAddDecision = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMeeting || !newDecisionText.trim()) return;
    setIsAddingDecision(true);
    try {
      const res = await fetch("/api/ecosystem/meetings/decisions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          meetingId: selectedMeeting.id,
          decisionText: newDecisionText,
          ownerId: newDecisionOwnerId || null,
          dueDate: newDecisionDueDate || null,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        toast.error(data.error || "تعذر إضافة القرار.");
        return;
      }
      setMeetings((prev) =>
        prev.map((m) =>
          m.id === selectedMeeting.id
            ? { ...m, decisions: [...m.decisions, data.decision] }
            : m
        )
      );
      setNewDecisionText("");
      setNewDecisionDueDate("");
      toast.success("تم تسجيل القرار ضمن الاجتماع.");
    } catch {
      toast.error("تعذر الاتصال بالخادم.");
    } finally {
      setIsAddingDecision(false);
    }
  };

  const handleDecisionStatusChange = async (
    decision: EcosystemDecision,
    nextStatus: DecisionStatus
  ) => {
    try {
      const res = await fetch("/api/ecosystem/meetings/decisions", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "update",
          id: decision.id,
          status: nextStatus,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        toast.error(data.error || "تعذر تحديث حالة القرار.");
        return;
      }
      setMeetings((prev) =>
        prev.map((m) =>
          m.id === decision.meetingId
            ? {
                ...m,
                decisions: m.decisions.map((d) =>
                  d.id === decision.id ? { ...d, status: nextStatus } : d
                ),
              }
            : m
        )
      );
    } catch {
      toast.error("تعذر الاتصال بالخادم.");
    }
  };

  const convertDecisionToTask = async (
    decision: EcosystemDecision,
    overrideProjectId?: string
  ) => {
    if (!selectedMeeting) return;
    const targetProject = overrideProjectId || selectedMeeting.projectId;
    if (!targetProject) {
      if (projectOptions.length === 0) {
        toast.error(
          "لا يوجد مشروع مرتبط بهذا الاجتماع ولا توجد مشاريع متاحة حالياً. أنشئ مشروعاً أولاً من صفحة المشاريع."
        );
        return;
      }
      setPickerDecisionId(decision.id);
      setPickerProjectId(projectOptions[0].id);
      return;
    }

    setConvertingDecisionId(decision.id);
    try {
      const res = await fetch("/api/ecosystem/meetings/decisions", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "convert_to_task",
          id: decision.id,
          projectId: targetProject,
          priority: "medium",
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        toast.error(data.error || "تعذر تحويل القرار إلى مهمة.");
        return;
      }
      setMeetings((prev) =>
        prev.map((m) =>
          m.id === decision.meetingId
            ? {
                ...m,
                decisions: m.decisions.map((d) =>
                  d.id === decision.id ? data.decision : d
                ),
              }
            : m
        )
      );
      setPickerDecisionId(null);
      toast.success("تم تحويل القرار إلى مهمة تنفيذية بنجاح.", {
        action: {
          label: "فتح المشروع",
          onClick: () => {
            router.push(`/dashboard/projects?project=${targetProject}`);
          },
        },
      });
    } catch {
      toast.error("حدث خطأ أثناء التحويل.");
    } finally {
      setConvertingDecisionId(null);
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
              <CalendarClock className="size-6 text-[#2360A5]" />
              <span>الاجتماعات والمحاضر والقرارات</span>
            </h1>
            <Badge
              variant="secondary"
              className="border border-[#2360A5]/20 bg-[#2360A5]/10 px-2.5 py-0.5 text-xs font-semibold text-[#2360A5]"
            >
              <span dir="ltr" className="inline-block font-mono tabular-nums">
                {meetings.length}
              </span>{" "}
              اجتماع
            </Badge>
          </div>
          <p className="text-sm text-[#475569]">
            جدولة الاجتماعات، تدوين المحاضر والقرارات، وتحويل أي قرار مباشرةً
            إلى مهمة تنفيذية بنقرة واحدة.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            type="button"
            variant="outline"
            onClick={fetchMeetings}
            disabled={isLoading}
            className="border-[#CBD5E1] bg-white text-[#163063] hover:bg-[#F2F8FC]"
          >
            <RefreshCw className={cn("size-4", isLoading && "animate-spin")} />
            <span>تحديث</span>
          </Button>
          {canManage && !migrationPendingMsg && (
            <Button
              type="button"
              onClick={() => setIsCreateOpen(true)}
              className="bg-[#163063] text-white hover:bg-[#2360A5]"
            >
              <Plus className="size-4" />
              <span>جدولة اجتماع</span>
            </Button>
          )}
        </div>
      </div>

      {/* Banners */}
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

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: "إجمالي الاجتماعات",
            value: meetings.length,
            hint: "ضمن نطاق صلاحيتك",
            color: "text-[#163063]",
          },
          {
            label: "اجتماعات مجدولة",
            value: meetings.filter((m) => m.status === "scheduled").length,
            hint: "قادمة أو قيد الانعقاد",
            color: "text-[#2360A5]",
          },
          {
            label: "القرارات المسجلة",
            value: totalDecisions,
            hint: "مرتبطة بمحاضر الاجتماعات",
            color: "text-[#163063]",
          },
          {
            label: "قرارات محوّلة لمهام",
            value: convertedDecisions,
            hint: "مربوطة مباشرةً بلوحة المشاريع",
            color: "text-emerald-700",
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
      <div className="flex flex-col gap-3 rounded-2xl border border-[#E2ECF5] bg-white p-4 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:w-80">
          <Search className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-[#475569]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث بعنوان الاجتماع أو المشروع..."
            className="h-10 w-full rounded-xl border border-[#CBD5E1] bg-white pr-10 pl-3.5 text-xs text-[#163063] placeholder:text-[#475569]/60 focus-visible:border-[#2360A5] focus-visible:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: "all", label: "الكل" },
            { id: "scheduled", label: "مجدول" },
            { id: "completed", label: "مكتمل" },
            { id: "archived", label: "مؤرشف" },
          ].map((st) => (
            <button
              type="button"
              key={st.id}
              onClick={() => setStatusFilter(st.id)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                statusFilter === st.id
                  ? "bg-[#163063] text-white"
                  : "border border-[#E2ECF5] bg-[#F8FAFC] text-[#475569] hover:bg-[#F2F8FC]"
              )}
            >
              {st.label}
            </button>
          ))}
        </div>
      </div>

      {/* Meetings Table */}
      <div className="overflow-hidden rounded-2xl border border-[#E2ECF5] bg-white">
        {isLoading ? (
          <div className="p-12 text-center text-sm text-[#475569]">
            جاري تحميل الاجتماعات...
          </div>
        ) : filteredMeetings.length === 0 ? (
          <div className="p-12 text-center text-sm text-[#475569]">
            {migrationPendingMsg
              ? "بانتظار تطبيق ملف الترحيل في Supabase."
              : "لا توجد اجتماعات مسجلة حالياً."}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-right text-sm">
              <thead className="border-b border-[#E2ECF5] bg-[#F8FAFC] text-xs font-semibold text-[#475569]">
                <tr className="h-12">
                  <th className="px-4 py-3.5">الاجتماع / المشروع</th>
                  <th className="px-4 py-3.5">الموعد</th>
                  <th className="px-4 py-3.5">المنظّم</th>
                  <th className="px-4 py-3.5">الحالة</th>
                  <th className="px-4 py-3.5">القرارات (المحوّلة)</th>
                  <th className="px-4 py-3.5 text-center">المحضر</th>
                </tr>
              </thead>
              <tbody>
                {filteredMeetings.map((m) => {
                  const stMeta = MEETING_STATUS_META[m.status];
                  const convCount = m.decisions.filter(
                    (d) => d.convertedTaskId
                  ).length;

                  return (
                    <tr
                      key={m.id}
                      className="min-h-12 border-b border-[#E2ECF5] transition-colors last:border-b-0 hover:bg-[#F8FAFC]"
                    >
                      <td className="px-4 py-3.5">
                        <button
                          type="button"
                          onClick={() => setSelectedMeetingId(m.id)}
                          className="text-right font-semibold text-[#163063] hover:text-[#2360A5] hover:underline"
                        >
                          {m.title}
                        </button>
                        <p className="mt-0.5 text-[11px] text-[#475569]">
                          {m.projectTitle}
                        </p>
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          dir="ltr"
                          className="inline-block whitespace-nowrap font-mono text-xs text-[#1E293B]"
                        >
                          {formatMeetingDate(m.meetingDate)}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-xs text-[#475569]">
                        {m.organizerName}
                      </td>
                      <td className="px-4 py-3.5">
                        <Badge
                          variant="secondary"
                          className={cn(
                            "border px-2.5 py-0.5 text-xs font-medium",
                            stMeta.className
                          )}
                        >
                          {stMeta.label}
                        </Badge>
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          dir="ltr"
                          className="inline-block whitespace-nowrap font-mono text-xs font-semibold text-[#163063]"
                        >
                          {convCount}/{m.decisions.length}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-center">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedMeetingId(m.id)}
                          className="border-[#CBD5E1] bg-white text-xs text-[#163063] hover:bg-[#F2F8FC]"
                        >
                          <ClipboardCheck className="size-3.5" />
                          <span>المحضر والقرارات</span>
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

      {/* Create Meeting Modal */}
      {isCreateOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1D2B]/40 p-4 backdrop-blur-[1px]">
          <div className="flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-[#E2ECF5] bg-white shadow-xl">
            <div className="flex shrink-0 items-center justify-between border-b border-[#E2ECF5] bg-[#163063] px-6 py-4 text-white">
              <h2 className="text-sm font-semibold">جدولة اجتماع جديد</h2>
              <button
                type="button"
                onClick={() => setIsCreateOpen(false)}
                aria-label="إغلاق"
                className="rounded-lg p-1 text-white/80 hover:bg-white/10 hover:text-white"
              >
                <X className="size-5" />
              </button>
            </div>

            <form
              onSubmit={handleCreateMeeting}
              className="space-y-4 overflow-y-auto p-6 text-xs"
            >
              <div>
                <label className="mb-1.5 block font-semibold text-[#163063]">
                  عنوان الاجتماع *
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="مثال: اجتماع انطلاق مشروع التحول الرقمي"
                  className={INPUT_CLASS}
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block font-semibold text-[#163063]">
                    ربط بمشروع (اختياري)
                  </label>
                  <select
                    value={newProjectId}
                    onChange={(e) => setNewProjectId(e.target.value)}
                    className={INPUT_CLASS}
                  >
                    <option value="">اجتماع عام / تنسيقي</option>
                    {projectOptions.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block font-semibold text-[#163063]">
                    التاريخ والوقت *
                  </label>
                  <input
                    type="datetime-local"
                    required
                    dir="ltr"
                    value={newMeetingDate}
                    onChange={(e) => setNewMeetingDate(e.target.value)}
                    className={cn(INPUT_CLASS, "font-mono text-right")}
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block font-semibold text-[#163063]">
                  جدول الأعمال (Agenda)
                </label>
                <textarea
                  rows={3}
                  value={newAgenda}
                  onChange={(e) => setNewAgenda(e.target.value)}
                  placeholder="النقاط الرئيسية المطلوب مناقشتها..."
                  className="w-full rounded-xl border border-[#CBD5E1] bg-white p-3 text-sm text-[#163063] focus-visible:border-[#2360A5] focus-visible:outline-none"
                />
              </div>

              {staffOptions.length > 0 && (
                <div className="space-y-2 rounded-xl border border-[#E2ECF5] bg-[#F8FAFC] p-3.5">
                  <p className="flex items-center gap-1.5 font-semibold text-[#163063]">
                    <Users className="size-3.5 text-[#2360A5]" />
                    <span>الحضور من الفريق</span>
                  </p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {staffOptions.map((s) => (
                      <label
                        key={s.id}
                        className="flex cursor-pointer items-center gap-2 rounded-lg border border-[#E2ECF5] bg-white px-2.5 py-2"
                      >
                        <input
                          type="checkbox"
                          checked={newAttendeeEmails.includes(s.email)}
                          onChange={() => toggleAttendeeEmail(s.email)}
                          className="size-4 rounded border-[#CBD5E1]"
                        />
                        <span className="truncate text-xs text-[#163063]">
                          {s.name}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-end gap-2 border-t border-[#E2ECF5] pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsCreateOpen(false)}
                >
                  إلغاء
                </Button>
                <Button
                  type="submit"
                  disabled={isCreating}
                  className="bg-[#163063] text-white hover:bg-[#2360A5]"
                >
                  {isCreating ? "جاري الحفظ..." : "جدولة الاجتماع"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Meeting Detail Modal (Minutes + Decisions + 1-click Convert) */}
      {selectedMeeting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1D2B]/40 p-4 backdrop-blur-[1px]">
          <div className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#E2ECF5] bg-white shadow-xl">
            <div className="flex shrink-0 items-center justify-between border-b border-[#E2ECF5] bg-[#163063] px-6 py-4 text-white">
              <div>
                <h2 className="text-base font-bold">{selectedMeeting.title}</h2>
                <p className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-white/75">
                  <span>{selectedMeeting.projectTitle}</span>
                  <span>•</span>
                  <span dir="ltr" className="inline-block font-mono">
                    {formatMeetingDate(selectedMeeting.meetingDate)}
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedMeetingId(null)}
                aria-label="إغلاق"
                className="rounded-lg p-1.5 text-white/80 hover:bg-white/10 hover:text-white"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="grid flex-1 grid-cols-1 gap-6 overflow-y-auto p-6 lg:grid-cols-12">
              {/* Right column: Minutes & Status */}
              <form
                onSubmit={handleSaveMeetingMinutes}
                className="space-y-4 lg:col-span-5"
              >
                <h3 className="text-sm font-bold text-[#163063]">
                  محضر الاجتماع وتفاصيله
                </h3>

                <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block font-semibold text-[#163063]">
                      الحالة
                    </label>
                    <select
                      value={editStatus}
                      onChange={(e) =>
                        setEditStatus(e.target.value as MeetingStatus)
                      }
                      className={INPUT_CLASS}
                    >
                      {Object.entries(MEETING_STATUS_META).map(([k, meta]) => (
                        <option key={k} value={k}>
                          {meta.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold text-[#163063]">
                      المشروع المرتبط
                    </label>
                    <select
                      value={editProjectId}
                      onChange={(e) => setEditProjectId(e.target.value)}
                      className={INPUT_CLASS}
                    >
                      <option value="">اجتماع عام / تنسيقي</option>
                      {projectOptions.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="text-xs">
                  <label className="mb-1 block font-semibold text-[#163063]">
                    جدول الأعمال
                  </label>
                  <textarea
                    rows={3}
                    value={editAgenda}
                    onChange={(e) => setEditAgenda(e.target.value)}
                    className="w-full rounded-xl border border-[#CBD5E1] bg-white p-3 text-sm text-[#163063] focus-visible:border-[#2360A5] focus-visible:outline-none"
                  />
                </div>

                <div className="text-xs">
                  <label className="mb-1 block font-semibold text-[#163063]">
                    محضر الاجتماع (Minutes)
                  </label>
                  <textarea
                    rows={6}
                    value={editMinutes}
                    onChange={(e) => setEditMinutes(e.target.value)}
                    placeholder="سجّل ملخص المناقشات والمخرجات والتوافقات..."
                    className="w-full rounded-xl border border-[#CBD5E1] bg-white p-3 text-sm text-[#163063] focus-visible:border-[#2360A5] focus-visible:outline-none"
                  />
                </div>

                <div className="flex justify-end">
                  <Button
                    type="submit"
                    disabled={isSavingMeeting}
                    className="bg-[#163063] text-white hover:bg-[#2360A5]"
                  >
                    {isSavingMeeting ? "جاري الحفظ..." : "حفظ المحضر"}
                  </Button>
                </div>
              </form>

              {/* Left column: Decisions + 1-click Convert to Task */}
              <div className="space-y-4 border-t border-[#E2ECF5] pt-6 lg:col-span-7 lg:border-t-0 lg:border-r lg:pt-0 lg:pr-6">
                <div className="flex items-center justify-between">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-[#163063]">
                    <CheckCircle2 className="size-4 text-[#47A3B8]" />
                    <span>قرارات الاجتماع</span>
                  </h3>
                  <span
                    dir="ltr"
                    className="inline-block whitespace-nowrap rounded-full border border-[#E2ECF5] bg-[#F2F8FC] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#163063]"
                  >
                    {
                      selectedMeeting.decisions.filter((d) => d.convertedTaskId)
                        .length
                    }
                    /{selectedMeeting.decisions.length}
                  </span>
                </div>

                {/* Add Decision form */}
                <form
                  onSubmit={handleAddDecision}
                  className="space-y-2.5 rounded-xl border border-[#E2ECF5] bg-[#F8FAFC] p-3.5 text-xs"
                >
                  <textarea
                    rows={2}
                    required
                    value={newDecisionText}
                    onChange={(e) => setNewDecisionText(e.target.value)}
                    placeholder="اكتب نص القرار المتخذ في الاجتماع..."
                    className="w-full rounded-xl border border-[#CBD5E1] bg-white p-2.5 text-sm text-[#163063] focus-visible:border-[#2360A5] focus-visible:outline-none"
                  />
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <select
                      value={newDecisionOwnerId}
                      onChange={(e) => setNewDecisionOwnerId(e.target.value)}
                      className="h-9 rounded-lg border border-[#CBD5E1] bg-white px-2.5 text-xs text-[#163063]"
                    >
                      <option value="">المسؤول: غير محدد</option>
                      {staffOptions.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                    <input
                      type="date"
                      dir="ltr"
                      value={newDecisionDueDate}
                      onChange={(e) => setNewDecisionDueDate(e.target.value)}
                      className="h-9 rounded-lg border border-[#CBD5E1] bg-white px-2.5 font-mono text-xs text-[#163063]"
                    />
                  </div>
                  <div className="flex justify-end">
                    <Button
                      type="submit"
                      size="sm"
                      disabled={isAddingDecision || !newDecisionText.trim()}
                      className="bg-[#163063] text-white hover:bg-[#2360A5]"
                    >
                      <Plus className="size-3.5" />
                      <span>
                        {isAddingDecision ? "جاري الإضافة..." : "تسجيل القرار"}
                      </span>
                    </Button>
                  </div>
                </form>

                {/* Decisions List */}
                {selectedMeeting.decisions.length === 0 ? (
                  <p className="rounded-xl border border-dashed border-[#CBD5E1] py-8 text-center text-xs text-[#475569]">
                    لم تُسجل قرارات لهذا الاجتماع بعد.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {selectedMeeting.decisions.map((dec) => {
                      const isConverted = Boolean(dec.convertedTaskId);
                      const isConverting = convertingDecisionId === dec.id;
                      const showPicker = pickerDecisionId === dec.id;

                      return (
                        <div
                          key={dec.id}
                          className="space-y-3 rounded-xl border border-[#E2ECF5] bg-white p-4"
                        >
                          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                            <div className="space-y-1.5">
                              <p className="text-sm font-semibold leading-relaxed text-[#163063]">
                                {dec.decisionText}
                              </p>
                              <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#475569]">
                                <span>المسؤول: {dec.ownerName}</span>
                                {dec.dueDate && (
                                  <span
                                    dir="ltr"
                                    className="inline-block whitespace-nowrap font-mono"
                                  >
                                    {dec.dueDate}
                                  </span>
                                )}
                              </div>
                            </div>

                            <select
                              value={dec.status}
                              onChange={(e) =>
                                handleDecisionStatusChange(
                                  dec,
                                  e.target.value as DecisionStatus
                                )
                              }
                              className={cn(
                                "h-8 shrink-0 rounded-lg border px-2.5 text-xs font-medium",
                                DECISION_STATUS_META[dec.status].className
                              )}
                            >
                              {Object.entries(DECISION_STATUS_META).map(
                                ([k, meta]) => (
                                  <option key={k} value={k}>
                                    {meta.label}
                                  </option>
                                )
                              )}
                            </select>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E2ECF5] pt-3">
                            {isConverted ? (
                              <Link
                                href={
                                  dec.convertedTaskProjectId
                                    ? `/dashboard/projects?project=${dec.convertedTaskProjectId}`
                                    : "/dashboard/projects"
                                }
                                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-500/20"
                              >
                                <FolderKanban className="size-3.5" />
                                <span>تم التحويل إلى مهمة — فتح المشروع</span>
                                <ArrowUpRight className="size-3.5" />
                              </Link>
                            ) : (
                              <button
                                type="button"
                                disabled={isConverting}
                                onClick={() => convertDecisionToTask(dec)}
                                className="inline-flex items-center gap-1.5 rounded-lg bg-[#163063] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#2360A5] disabled:opacity-60"
                              >
                                <Plus className="size-3.5" />
                                <span>
                                  {isConverting
                                    ? "جاري التحويل..."
                                    : "تحويل القرار إلى مهمة"}
                                </span>
                              </button>
                            )}
                          </div>

                          {showPicker && (
                            <div className="flex flex-col gap-2 rounded-xl border border-[#3488C4]/30 bg-[#F2F8FC] p-3 text-xs sm:flex-row sm:items-center">
                              <span className="shrink-0 font-semibold text-[#163063]">
                                اختر المشروع المستهدف:
                              </span>
                              <select
                                value={pickerProjectId}
                                onChange={(e) =>
                                  setPickerProjectId(e.target.value)
                                }
                                className="h-9 flex-1 rounded-lg border border-[#CBD5E1] bg-white px-2.5 text-xs text-[#163063]"
                              >
                                {projectOptions.map((p) => (
                                  <option key={p.id} value={p.id}>
                                    {p.title}
                                  </option>
                                ))}
                              </select>
                              <div className="flex items-center gap-1.5">
                                <Button
                                  type="button"
                                  size="sm"
                                  disabled={!pickerProjectId || isConverting}
                                  onClick={() =>
                                    convertDecisionToTask(dec, pickerProjectId)
                                  }
                                  className="bg-[#163063] text-white hover:bg-[#2360A5]"
                                >
                                  تأكيد التحويل
                                </Button>
                                <Button
                                  type="button"
                                  size="sm"
                                  variant="outline"
                                  onClick={() => setPickerDecisionId(null)}
                                >
                                  إلغاء
                                </Button>
                              </div>
                            </div>
                          )}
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
    </div>
  );
}
