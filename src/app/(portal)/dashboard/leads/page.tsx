"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Inbox,
  Search,
  RefreshCw,
  MessageCircle,
  UserCheck,
  ExternalLink,
  X,
  FolderPlus,
  FolderKanban,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";
import { InquiryRecord } from "@/app/api/inquiries/route";
import { DEMO_USERS, getCurrentUser, UserProfile } from "@/data/portalAuth";
import {
  ECOSYSTEM_PILLAR_OPTIONS,
  EcosystemStaffOption,
  mapInquiryServiceToPillar,
} from "@/lib/ecosystem/schemas";
import { PillarSlug } from "@/data/siteContent";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ProjectLinkInfo {
  projectId: string;
  title: string;
  status: string;
}

const INPUT_CLASS =
  "h-10 w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 text-sm text-[#163063] placeholder:text-[#475569]/60 focus-visible:border-[#2360A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4]/40";

const ELIGIBLE_CONVERT_STATUSES = new Set(["closed_won", "proposal_sent"]);

export default function LeadsCrmPage() {
  const router = useRouter();
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [projectLinks, setProjectLinks] = useState<
    Record<string, ProjectLinkInfo>
  >({});
  const [staffOptions, setStaffOptions] = useState<EcosystemStaffOption[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState<UserProfile>(
    DEMO_USERS.super_admin
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedInquiry, setSelectedInquiry] = useState<InquiryRecord | null>(
    null
  );
  const [isUpdating, setIsUpdating] = useState(false);
  const [rbacBypass, setRbacBypass] = useState(false);
  const [accessDeniedMsg, setAccessDeniedMsg] = useState<string | null>(null);

  // Convert-to-project modal state
  const [convertTarget, setConvertTarget] = useState<InquiryRecord | null>(
    null
  );
  const [convertTitle, setConvertTitle] = useState("");
  const [convertPillar, setConvertPillar] =
    useState<PillarSlug>("project-execution");
  const [convertOrgName, setConvertOrgName] = useState("");
  const [convertOwnerId, setConvertOwnerId] = useState("");
  const [convertSummary, setConvertSummary] = useState("");
  const [convertStartDate, setConvertStartDate] = useState("");
  const [convertEndDate, setConvertEndDate] = useState("");
  const [convertIsPublic, setConvertIsPublic] = useState(false);
  const [convertError, setConvertError] = useState("");
  const [isConverting, setIsConverting] = useState(false);

  const fetchData = async () => {
    setIsLoading(true);
    setAccessDeniedMsg(null);
    try {
      const [inqRes, linksRes, staffRes] = await Promise.all([
        fetch("/api/inquiries", { cache: "no-store" }),
        fetch("/api/ecosystem/projects?summary=links", { cache: "no-store" }).catch(
          () => null
        ),
        fetch("/api/staff", { cache: "no-store" }).catch(() => null),
      ]);

      const data = await inqRes.json();
      if (inqRes.status === 401 || inqRes.status === 403) {
        setInquiries([]);
        setAccessDeniedMsg(
          data.error ||
            "صلاحيات دورك الحالي لا تخولك الوصول إلى سجل طلبات المشاريع (CRM)."
        );
        return;
      }
      if (data.success && Array.isArray(data.inquiries)) {
        setInquiries(data.inquiries);
      }

      if (linksRes && linksRes.ok) {
        const linksData = await linksRes.json().catch(() => null);
        if (linksData?.success && linksData.links) {
          setProjectLinks(linksData.links);
        }
      }

      if (staffRes && staffRes.ok) {
        const staffData = await staffRes.json().catch(() => null);
        if (staffData?.success && Array.isArray(staffData.members)) {
          setStaffOptions(
            staffData.members.map(
              (m: {
                id: string;
                name: string;
                email: string;
                roleId: string;
                role: string;
              }) => ({
                id: m.id,
                name: m.name,
                email: m.email,
                roleId: m.roleId,
                roleTitle: m.role,
              })
            )
          );
        }
      }
    } catch (e) {
      console.error("Error fetching inquiries:", e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const onRoleChange = () => {
      setCurrentUser(getCurrentUser());
      void fetchData();
    };
    queueMicrotask(onRoleChange);
    window.addEventListener("rao-role-changed", onRoleChange);
    return () => window.removeEventListener("rao-role-changed", onRoleChange);
  }, []);

  const handleStatusChange = async (inquiryId: string, newStatus: string) => {
    setIsUpdating(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: inquiryId, status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setInquiries((prev) =>
          prev.map((item) =>
            item.id === inquiryId || item.refId === inquiryId
              ? { ...item, status: newStatus as InquiryRecord["status"] }
              : item
          )
        );
        if (selectedInquiry) {
          setSelectedInquiry((prev) =>
            prev
              ? { ...prev, status: newStatus as InquiryRecord["status"] }
              : null
          );
        }
        toast.success("تم تحديث حالة الطلب بنجاح.");
      } else {
        toast.error(data.error || "تعذر تحديث حالة الطلب.");
      }
    } catch {
      toast.error("حدث خطأ أثناء الاتصال بالخادم.");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleAssignToManager = async (
    inquiryId: string,
    managerEmail: string
  ) => {
    setIsUpdating(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: inquiryId, assignedTo: managerEmail }),
      });
      const data = await res.json();
      if (data.success) {
        setInquiries((prev) =>
          prev.map((item) =>
            item.id === inquiryId || item.refId === inquiryId
              ? { ...item, assignedTo: managerEmail }
              : item
          )
        );
        toast.success("تم تحديث إسناد الطلب.");
      } else {
        toast.error(data.error || "تعذر إسناد الطلب.");
      }
    } catch {
      toast.error("حدث خطأ أثناء الاتصال بالخادم.");
    } finally {
      setIsUpdating(false);
    }
  };

  const openConvertModal = (inq: InquiryRecord) => {
    setConvertError("");
    setConvertTarget(inq);
    setConvertTitle(
      inq.projectName?.trim() ||
        `مشروع ${inq.entityName || inq.entityTypeName}`
    );
    setConvertPillar(mapInquiryServiceToPillar(inq.services));
    setConvertOrgName(inq.entityName?.trim() || inq.entityTypeName);
    setConvertOwnerId(currentUser.id);
    setConvertSummary(inq.notes || "");
    setConvertStartDate(new Date().toISOString().split("T")[0]);
    setConvertEndDate("");
    setConvertIsPublic(false);
  };

  const handleConvertSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!convertTarget) return;
    setConvertError("");
    setIsConverting(true);

    try {
      const res = await fetch("/api/ecosystem/projects/convert-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inquiryId: convertTarget.id,
          title: convertTitle,
          pillarSlug: convertPillar,
          organizationName: convertOrgName,
          ownerId: convertOwnerId || null,
          summary: convertSummary,
          startDate: convertStartDate || null,
          targetEndDate: convertEndDate || null,
          isPublic: convertIsPublic,
        }),
      });
      const data = await res.json();

      if (res.status === 409 && data.existingProjectId) {
        setProjectLinks((prev) => ({
          ...prev,
          [convertTarget.id]: {
            projectId: data.existingProjectId,
            title: convertTitle,
            status: "planning",
          },
        }));
        setConvertError(data.error || "تم تحويل هذا الطلب إلى مشروع مسبقاً.");
        return;
      }

      if (!res.ok || !data.success) {
        setConvertError(data.error || "تعذر تحويل الطلب إلى مشروع.");
        return;
      }

      setProjectLinks((prev) => ({
        ...prev,
        [convertTarget.id]: {
          projectId: data.project.id,
          title: data.project.title,
          status: data.project.status,
        },
      }));
      setConvertTarget(null);
      setSelectedInquiry(null);
      toast.success(
        `تم تحويل الطلب ${convertTarget.refId} إلى مشروع بنجاح.`,
        {
          action: {
            label: "فتح المشروع",
            onClick: () => {
              router.push(`/dashboard/projects?project=${data.project.id}`);
            },
          },
        }
      );
    } catch {
      setConvertError("تعذر الاتصال بالخادم أثناء التحويل.");
    } finally {
      setIsConverting(false);
    }
  };

  // Enforce RBAC Lead Isolation
  const visibleInquiries = useMemo(() => {
    return inquiries.filter((inq) => {
      if (currentUser.role === "super_admin" || rbacBypass) {
        // full visibility
      } else if (currentUser.role === "sector_manager") {
        const isAssigned = inq.assignedTo === currentUser.email;
        const matchesSector =
          currentUser.sector && inq.services.includes(currentUser.sector);
        if (!isAssigned && !matchesSector) {
          return false;
        }
      }

      if (statusFilter !== "all" && inq.status !== statusFilter) {
        return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const inRef = inq.refId.toLowerCase().includes(q);
        const inEntity = (inq.entityName || inq.entityTypeName)
          .toLowerCase()
          .includes(q);
        const inContact = inq.contactName.toLowerCase().includes(q);
        const inPhone = inq.contactPhone.toLowerCase().includes(q);
        const inCity = inq.city.toLowerCase().includes(q);
        return inRef || inEntity || inContact || inPhone || inCity;
      }

      return true;
    });
  }, [inquiries, currentUser, rbacBypass, statusFilter, searchQuery]);

  const getStatusClass = (status: string) => {
    switch (status) {
      case "new":
        return "bg-amber-500/10 text-amber-700 border-amber-500/20";
      case "reviewing":
        return "bg-[#2360A5]/10 text-[#2360A5] border-[#2360A5]/20";
      case "contacted":
        return "bg-[#47A3B8]/15 text-[#163063] border-[#47A3B8]/30";
      case "proposal_sent":
        return "bg-emerald-500/10 text-emerald-700 border-emerald-500/20";
      case "closed_won":
        return "bg-emerald-500/15 text-emerald-800 border-emerald-600/25";
      default:
        return "bg-slate-500/10 text-[#475569] border-slate-500/20";
    }
  };

  const canManageLeads =
    currentUser.role === "super_admin" ||
    currentUser.role === "sector_manager";

  const assignOptions =
    staffOptions.length > 0
      ? staffOptions.filter(
          (s) => s.roleId === "super_admin" || s.roleId === "sector_manager"
        )
      : [
          {
            id: DEMO_USERS.super_admin.id,
            name: DEMO_USERS.super_admin.name,
            email: DEMO_USERS.super_admin.email,
            roleId: "super_admin",
            roleTitle: "المدير العام",
          },
          {
            id: DEMO_USERS.sector_manager.id,
            name: DEMO_USERS.sector_manager.name,
            email: DEMO_USERS.sector_manager.email,
            roleId: "sector_manager",
            roleTitle: "مدير قطاع المشاريع والتنفيذ",
          },
        ];

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E2ECF5] bg-white p-6 md:flex-row md:items-center">
        <div>
          <div className="mb-1 flex flex-wrap items-center gap-2.5">
            <h1 className="flex items-center gap-2 text-2xl font-bold text-[#163063]">
              <Inbox className="size-6 text-[#2360A5]" />
              <span>إدارة وتأهيل طلبات المشاريع (CRM)</span>
            </h1>
            <Badge
              variant="secondary"
              className="border border-[#2360A5]/20 bg-[#2360A5]/10 px-2.5 py-0.5 text-xs font-semibold text-[#2360A5]"
            >
              <span
                dir="ltr"
                className="inline-block whitespace-nowrap font-mono tabular-nums"
              >
                {visibleInquiries.length}
              </span>{" "}
              طلب
            </Badge>
          </div>
          <p className="text-sm text-[#475569]">
            ربط مباشر مع معالج بدء المشروع، الأرقام المرجعية المعتمدة، وتحويل
            الطلبات المعتمدة إلى مشاريع تنفيذية.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          size="default"
          onClick={fetchData}
          disabled={isLoading}
          className="w-fit border-[#CBD5E1] bg-white text-[#163063] hover:bg-[#F2F8FC]"
        >
          <RefreshCw className={cn("size-4", isLoading && "animate-spin")} />
          <span>تحديث البيانات</span>
        </Button>
      </div>

      {/* RBAC Role Isolation Banner */}
      <div
        className={cn(
          "flex flex-col items-start justify-between gap-3 rounded-2xl border p-4 text-xs leading-relaxed sm:flex-row sm:items-center",
          currentUser.role === "super_admin"
            ? "border-[#2360A5]/20 bg-[#2360A5]/5 text-[#163063]"
            : currentUser.role === "sector_manager"
            ? "border-[#47A3B8]/30 bg-[#47A3B8]/10 text-[#163063]"
            : "border-[#E2ECF5] bg-white text-[#475569]"
        )}
      >
        <div className="flex items-start gap-2.5">
          <UserCheck className="mt-0.5 size-4 shrink-0 text-[#2360A5]" />
          <div>
            <span className="font-semibold text-[#163063]">
              نظام عزل وتوزيع الصلاحيات (RBAC):
            </span>{" "}
            {currentUser.role === "super_admin" ? (
              <span>
                أنت مسجل بصلاحية <strong>المدير العام</strong> — تشاهد كافة
                الطلبات وتملك حق الإسناد والتحويل إلى مشاريع.
              </span>
            ) : currentUser.role === "sector_manager" ? (
              <span>
                أنت مسجل بصلاحية <strong>مدير قطاع</strong> — تقتصر شاشتك على
                الطلبات المسندة إليك أو المشمولة بنطاقك.
              </span>
            ) : (
              <span>
                أنت مسجل بصلاحية <strong>{currentUser.roleTitle}</strong> —{" "}
                {accessDeniedMsg ||
                  "وصول محجوب عن واجهة طلبات المشاريع بموجب سياسة عزل الأدوار."}
              </span>
            )}
          </div>
        </div>

        {currentUser.role === "sector_manager" && (
          <button
            type="button"
            onClick={() => setRbacBypass(!rbacBypass)}
            className="shrink-0 text-xs font-semibold text-[#2360A5] underline hover:text-[#163063]"
          >
            {rbacBypass
              ? "تفعيل العزل (عرض نطاقي فقط)"
              : "تعطيل العزل للتجربة (عرض الكل)"}
          </button>
        )}
      </div>

      {/* Search & Status Filters */}
      <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#E2ECF5] bg-white p-4 md:flex-row">
        <div className="relative w-full md:w-96">
          <Search className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-[#475569]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث بالرقم المرجعي (RAO-...)، اسم الجهة، أو المسؤول..."
            className="h-10 w-full rounded-xl border border-[#CBD5E1] bg-white pr-10 pl-3.5 text-xs text-[#163063] placeholder:text-[#475569]/60 focus-visible:border-[#2360A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4]/40"
          />
        </div>

        <div className="flex w-full items-center gap-2 overflow-x-auto pb-1 md:w-auto md:pb-0">
          {[
            { id: "all", label: "كافة الحالات" },
            { id: "new", label: "جديد" },
            { id: "reviewing", label: "قيد الدراسة" },
            { id: "contacted", label: "تم التواصل" },
            { id: "proposal_sent", label: "تم إرسال العرض" },
            { id: "closed_won", label: "مغلق بنجاح" },
          ].map((st) => (
            <button
              type="button"
              key={st.id}
              onClick={() => setStatusFilter(st.id)}
              className={cn(
                "shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                statusFilter === st.id
                  ? "bg-[#163063] text-white"
                  : "border border-[#E2ECF5] bg-[#F8FAFC] text-[#475569] hover:bg-[#F2F8FC] hover:text-[#163063]"
              )}
            >
              {st.label}
            </button>
          ))}
        </div>
      </div>

      {/* Leads Table */}
      <div className="overflow-hidden rounded-2xl border border-[#E2ECF5] bg-white">
        {isLoading ? (
          <div className="p-12 text-center text-sm text-[#475569]">
            جاري تحميل طلبات المشاريع...
          </div>
        ) : visibleInquiries.length === 0 ? (
          <div className="p-12 text-center text-sm text-[#475569]">
            لا توجد طلبات مطابقة لمعايير البحث الحالية.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-right text-sm">
              <thead className="border-b border-[#E2ECF5] bg-[#F8FAFC] text-xs font-semibold text-[#475569]">
                <tr className="h-12">
                  <th className="px-4 py-3.5">الرقم المرجعي</th>
                  <th className="px-4 py-3.5">الكيان / الشريك</th>
                  <th className="px-4 py-3.5">الركائز المطلوبة</th>
                  <th className="px-4 py-3.5">المدينة والميزانية</th>
                  <th className="px-4 py-3.5">مسؤول التواصل</th>
                  <th className="px-4 py-3.5">الحالة</th>
                  <th className="px-4 py-3.5">الإسناد</th>
                  <th className="px-4 py-3.5 text-center">إجراءات</th>
                </tr>
              </thead>
              <tbody>
                {visibleInquiries.map((inq) => {
                  const linkedProject = projectLinks[inq.id];
                  const isConvertible =
                    canManageLeads &&
                    !linkedProject &&
                    ELIGIBLE_CONVERT_STATUSES.has(inq.status);
                  const assignedMember = assignOptions.find(
                    (s) =>
                      s.email.toLowerCase() ===
                      (inq.assignedTo || "").toLowerCase()
                  );

                  return (
                    <tr
                      key={inq.id}
                      className="min-h-12 border-b border-[#E2ECF5] transition-colors last:border-b-0 hover:bg-[#F8FAFC]"
                    >
                      <td className="px-4 py-3.5">
                        <button
                          type="button"
                          onClick={() => setSelectedInquiry(inq)}
                          title="عرض التفاصيل الكاملة"
                          className="font-mono text-xs font-semibold text-[#2360A5] hover:text-[#163063] hover:underline"
                        >
                          <span
                            dir="ltr"
                            className="inline-block whitespace-nowrap"
                          >
                            {inq.refId}
                          </span>
                        </button>
                      </td>

                      <td className="px-4 py-3.5">
                        <p className="text-xs font-semibold text-[#1E293B]">
                          {inq.entityName || inq.entityTypeName}
                        </p>
                        <span className="text-[11px] text-[#475569]">
                          {inq.entityTypeName}
                        </span>
                      </td>

                      <td className="max-w-[200px] px-4 py-3.5">
                        <p className="line-clamp-1 text-xs font-medium text-[#1E293B]">
                          {inq.serviceNames.join("، ")}
                        </p>
                        {inq.notes && (
                          <p className="mt-0.5 line-clamp-1 text-[11px] text-[#475569]">
                            {inq.notes}
                          </p>
                        )}
                      </td>

                      <td className="px-4 py-3.5">
                        <p className="text-xs font-semibold text-[#1E293B]">
                          {inq.city}
                        </p>
                        <span className="text-[11px] text-[#475569]">
                          {inq.budgetRange}
                        </span>
                      </td>

                      <td className="px-4 py-3.5">
                        <p className="text-xs font-semibold text-[#1E293B]">
                          {inq.contactName}
                        </p>
                        <span
                          dir="ltr"
                          className="inline-block whitespace-nowrap font-mono text-[11px] text-[#475569]"
                        >
                          {inq.contactPhone}
                        </span>
                      </td>

                      <td className="px-4 py-3.5">
                        <select
                          value={inq.status}
                          disabled={isUpdating || !canManageLeads}
                          onChange={(e) =>
                            handleStatusChange(inq.id, e.target.value)
                          }
                          className={cn(
                            "h-8 cursor-pointer rounded-lg border px-2.5 text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4]/40 disabled:cursor-not-allowed disabled:opacity-60",
                            getStatusClass(inq.status)
                          )}
                        >
                          <option value="new">جديد</option>
                          <option value="reviewing">قيد الدراسة</option>
                          <option value="contacted">تم التواصل</option>
                          <option value="proposal_sent">تم إرسال العرض</option>
                          <option value="closed_won">مغلق بنجاح</option>
                        </select>
                      </td>

                      <td className="px-4 py-3.5">
                        {currentUser.role === "super_admin" ? (
                          <select
                            value={inq.assignedTo || ""}
                            onChange={(e) =>
                              handleAssignToManager(inq.id, e.target.value)
                            }
                            className="h-8 rounded-lg border border-[#E2ECF5] bg-[#F8FAFC] px-2 text-xs text-[#163063] focus-visible:border-[#2360A5] focus-visible:outline-none"
                          >
                            <option value="">غير مسند</option>
                            {assignOptions.map((m) => (
                              <option key={m.email} value={m.email}>
                                {m.name}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <span className="text-xs text-[#475569]">
                            {assignedMember?.name || "الإدارة التنفيذية"}
                          </span>
                        )}
                      </td>

                      <td className="px-4 py-3.5 text-center">
                        <div className="flex flex-wrap items-center justify-center gap-1.5">
                          {linkedProject ? (
                            <Link
                              href={`/dashboard/projects?project=${linkedProject.projectId}`}
                              className="inline-flex items-center gap-1 rounded-lg border border-[#2360A5]/25 bg-[#2360A5]/10 px-2.5 py-1.5 text-xs font-semibold text-[#2360A5] transition-colors hover:bg-[#163063] hover:text-white"
                            >
                              <FolderKanban className="size-3.5" />
                              <span>عرض المشروع</span>
                            </Link>
                          ) : isConvertible ? (
                            <button
                              type="button"
                              onClick={() => openConvertModal(inq)}
                              className="inline-flex items-center gap-1 rounded-lg border border-[#163063]/20 bg-[#163063] px-2.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#2360A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4]"
                            >
                              <FolderPlus className="size-3.5" />
                              <span>تحويل إلى مشروع</span>
                            </button>
                          ) : null}

                          <a
                            href={inq.whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="متابعة عبر واتساب بالرقم المرجعي"
                            className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1.5 text-xs font-medium text-emerald-700 transition-colors hover:bg-emerald-600 hover:text-white"
                          >
                            <MessageCircle className="size-3.5" />
                            <span>متابعة</span>
                          </a>

                          <button
                            type="button"
                            onClick={() => setSelectedInquiry(inq)}
                            title="التفاصيل الكاملة"
                            aria-label="التفاصيل الكاملة"
                            className="rounded-lg p-1.5 text-[#475569] transition-colors hover:bg-[#F2F8FC] hover:text-[#163063]"
                          >
                            <ExternalLink className="size-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Inquiry Detail Modal */}
      {selectedInquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1D2B]/40 p-4 backdrop-blur-[1px]">
          <div className="w-full max-w-xl space-y-5 rounded-2xl border border-[#E2ECF5] bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between border-b border-[#E2ECF5] pb-4">
              <div>
                <span
                  dir="ltr"
                  className="inline-block whitespace-nowrap font-mono text-xs font-semibold text-[#2360A5]"
                >
                  {selectedInquiry.refId}
                </span>
                <h2 className="mt-0.5 text-lg font-semibold text-[#163063]">
                  {selectedInquiry.entityName || selectedInquiry.entityTypeName}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedInquiry(null)}
                aria-label="إغلاق"
                className="rounded-lg p-1.5 text-[#475569] hover:bg-[#F2F8FC] hover:text-[#163063]"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl border border-[#E2ECF5] bg-[#F8FAFC] p-3.5">
                <span className="mb-1 block text-[#475569]">نوع الكيان</span>
                <span className="font-semibold text-[#163063]">
                  {selectedInquiry.entityTypeName}
                </span>
              </div>
              <div className="rounded-xl border border-[#E2ECF5] bg-[#F8FAFC] p-3.5">
                <span className="mb-1 block text-[#475569]">المدينة</span>
                <span className="font-semibold text-[#163063]">
                  {selectedInquiry.city}
                </span>
              </div>
              <div className="rounded-xl border border-[#E2ECF5] bg-[#F8FAFC] p-3.5">
                <span className="mb-1 block text-[#475569]">الميزانية</span>
                <span className="font-semibold text-[#163063]">
                  {selectedInquiry.budgetRange}
                </span>
              </div>
              <div className="rounded-xl border border-[#E2ECF5] bg-[#F8FAFC] p-3.5">
                <span className="mb-1 block text-[#475569]">الإطار الزمني</span>
                <span className="font-semibold text-[#163063]">
                  {selectedInquiry.timeline}
                </span>
              </div>
            </div>

            <div className="space-y-3 text-xs">
              <div className="rounded-xl border border-[#E2ECF5] bg-white p-3.5">
                <span className="mb-1 block text-[#475569]">
                  الركائز المطلوبة
                </span>
                <span className="font-semibold text-[#163063]">
                  {selectedInquiry.serviceNames.join("، ")}
                </span>
              </div>

              {selectedInquiry.notes && (
                <div className="rounded-xl border border-[#E2ECF5] bg-[#F8FAFC] p-3.5">
                  <span className="mb-1 block text-[#475569]">
                    الملاحظات وتوصيف الاحتياج
                  </span>
                  <p className="leading-relaxed text-[#1E293B]">
                    {selectedInquiry.notes}
                  </p>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E2ECF5] bg-white p-3.5">
                <div>
                  <span className="block text-[#475569]">مسؤول التواصل</span>
                  <span className="font-semibold text-[#163063]">
                    {selectedInquiry.contactName}{" "}
                    {selectedInquiry.contactRole
                      ? `(${selectedInquiry.contactRole})`
                      : ""}
                  </span>
                </div>
                <div className="text-left">
                  <p>
                    <span
                      dir="ltr"
                      className="inline-block whitespace-nowrap font-mono font-semibold text-[#2360A5]"
                    >
                      {selectedInquiry.contactPhone}
                    </span>
                  </p>
                  {selectedInquiry.contactEmail && (
                    <p className="mt-0.5">
                      <span
                        dir="ltr"
                        className="inline-block whitespace-nowrap font-mono text-[11px] text-[#475569]"
                      >
                        {selectedInquiry.contactEmail}
                      </span>
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E2ECF5] pt-4">
              <div className="flex flex-wrap items-center gap-2">
                {projectLinks[selectedInquiry.id] ? (
                  <Button
                    asChild
                    size="default"
                    className="bg-[#163063] text-white hover:bg-[#2360A5]"
                  >
                    <Link
                      href={`/dashboard/projects?project=${projectLinks[selectedInquiry.id].projectId}`}
                    >
                      <FolderKanban className="size-4" />
                      <span>عرض المشروع المرتبط</span>
                    </Link>
                  </Button>
                ) : (
                  canManageLeads &&
                  ELIGIBLE_CONVERT_STATUSES.has(selectedInquiry.status) && (
                    <Button
                      type="button"
                      size="default"
                      onClick={() => openConvertModal(selectedInquiry)}
                      className="bg-[#163063] text-white hover:bg-[#2360A5]"
                    >
                      <FolderPlus className="size-4" />
                      <span>تحويل إلى مشروع</span>
                    </Button>
                  )
                )}

                <Button
                  asChild
                  size="default"
                  className="bg-emerald-600 text-white hover:bg-emerald-700"
                >
                  <a
                    href={selectedInquiry.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="size-4" />
                    <span>المتابعة عبر واتساب</span>
                  </a>
                </Button>
              </div>

              <Button
                type="button"
                variant="outline"
                size="default"
                onClick={() => setSelectedInquiry(null)}
                className="border-[#CBD5E1] bg-white text-[#475569] hover:bg-[#F2F8FC]"
              >
                إغلاق
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Convert to Project Modal */}
      {convertTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1D2B]/40 p-4 backdrop-blur-[1px]">
          <div className="flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-[#E2ECF5] bg-white shadow-xl">
            <div className="flex shrink-0 items-center justify-between border-b border-[#E2ECF5] bg-[#163063] px-6 py-4 text-white">
              <div className="flex items-center gap-2">
                <FolderPlus className="size-4 text-[#47A3B8]" />
                <h2 className="text-sm font-semibold">
                  تحويل الطلب إلى مشروع تنفيذي (
                  <span dir="ltr" className="inline-block font-mono">
                    {convertTarget.refId}
                  </span>
                  )
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setConvertTarget(null)}
                aria-label="إغلاق"
                className="rounded-lg p-1 text-white/80 hover:bg-white/10 hover:text-white"
              >
                <X className="size-5" />
              </button>
            </div>

            <form
              onSubmit={handleConvertSubmit}
              className="space-y-4 overflow-y-auto p-6 text-xs"
            >
              {convertError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-red-800"
                >
                  <AlertCircle className="mt-0.5 size-4 shrink-0 text-red-600" />
                  <span>{convertError}</span>
                </div>
              )}

              <div>
                <label className="mb-1.5 block font-semibold text-[#163063]">
                  عنوان المشروع التنفيذي *
                </label>
                <input
                  type="text"
                  required
                  value={convertTitle}
                  onChange={(e) => setConvertTitle(e.target.value)}
                  className={INPUT_CLASS}
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block font-semibold text-[#163063]">
                    الجهة الشريكة *
                  </label>
                  <input
                    type="text"
                    required
                    value={convertOrgName}
                    onChange={(e) => setConvertOrgName(e.target.value)}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-semibold text-[#163063]">
                    الركيزة التنفيذية *
                  </label>
                  <select
                    value={convertPillar}
                    onChange={(e) =>
                      setConvertPillar(e.target.value as PillarSlug)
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
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block font-semibold text-[#163063]">
                    مالك المشروع
                  </label>
                  <select
                    value={convertOwnerId}
                    disabled={currentUser.role !== "super_admin"}
                    onChange={(e) => setConvertOwnerId(e.target.value)}
                    className={cn(INPUT_CLASS, "disabled:opacity-70")}
                  >
                    {assignOptions.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block font-semibold text-[#163063]">
                    تاريخ البدء
                  </label>
                  <input
                    type="date"
                    dir="ltr"
                    value={convertStartDate}
                    onChange={(e) => setConvertStartDate(e.target.value)}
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
                    value={convertEndDate}
                    onChange={(e) => setConvertEndDate(e.target.value)}
                    className={cn(INPUT_CLASS, "font-mono text-right")}
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block font-semibold text-[#163063]">
                  ملخص نطاق المشروع
                </label>
                <textarea
                  rows={3}
                  value={convertSummary}
                  onChange={(e) => setConvertSummary(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] bg-white p-3 text-sm text-[#163063] focus-visible:border-[#2360A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4]/40"
                />
              </div>

              <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#E2ECF5] bg-[#F2F8FC]/60 p-3 text-xs text-[#163063]">
                <input
                  type="checkbox"
                  checked={convertIsPublic}
                  onChange={(e) => setConvertIsPublic(e.target.checked)}
                  className="size-4 rounded border-[#CBD5E1] text-[#163063]"
                />
                <span>
                  نشر المشروع في قسم «نماذج التنفيذ والممكنات» بالموقع العام
                  مباشرةً
                </span>
              </label>

              <div className="flex items-center justify-end gap-2 border-t border-[#E2ECF5] pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setConvertTarget(null)}
                >
                  إلغاء
                </Button>
                <Button
                  type="submit"
                  disabled={isConverting}
                  className="bg-[#163063] text-white hover:bg-[#2360A5]"
                >
                  {isConverting ? "جاري التحويل..." : "تأكيد التحويل إلى مشروع"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
