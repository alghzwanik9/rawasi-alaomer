"use client";

import React, { useState, useEffect } from "react";
import {
  ShieldCheck,
  History,
  FileCheck2,
  Lock,
  CheckCircle2,
  Search,
} from "lucide-react";
import {
  AuditLogRecord,
  SEEDED_AUDIT_LOGS,
} from "@/data/portalEnterpriseSeed";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const RBAC_ROWS = [
  {
    module: "طلبات المشاريع CRM",
    sa: "كاملة (الكل + إسناد)",
    sm: "طلبات قطاعه فقط",
    me: "محجوب (403)",
    gr: "محجوب (403)",
  },
  {
    module: "إدارة ونشر أدلة مرجع الجمعيات",
    sa: "صلاحية كاملة",
    sm: "محجوب (403)",
    me: "صانع (Maker) مسودات",
    gr: "مراجع معتمد (Checker)",
  },
  {
    module: "الموارد البشرية والدوام",
    sa: "إضافة موظفين واعتماد إجازات",
    sm: "تسجيل دوامه وفريقه",
    me: "تسجيل دوام شخصي",
    gr: "تدقيق السجلات والامتثال",
  },
  {
    module: "معرض المشاريع والمحفظة",
    sa: "إضافة وتعديل ونشر",
    sm: "مشاريع قطاعه فقط",
    me: "قراءة فقط",
    gr: "مراجعة جودة النشر",
  },
  {
    module: "سجل التدقيق والحوكمة",
    sa: "استعراض كامل السجل",
    sm: "محجوب (403)",
    me: "محجوب (403)",
    gr: "استعراض ومراجعة رقابية",
  },
];

const POLICIES = [
  {
    title: "ميثاق الجودة ونموذج تسليم المفتاح",
    code: "POL-QAL-01",
    dept: "المشاريع والتطوير",
    date: "2026",
    desc: "ضوابط وضمانات استلام وتسليم المشاريع الإنشائية والتجهيز المكتبي دون تكاليف خفية.",
  },
  {
    title: "لائحة الحوكمة والرقابة المزدوجة (Maker-Checker)",
    code: "POL-GOV-02",
    dept: "الامتثال واللوائح",
    date: "2026",
    desc: "تنظيم مسارات اعتماد الأدلة والنماذج التنموية ومنع انفراد أي موظف بالنشر دون تدقيق.",
  },
  {
    title: "سياسة تعارض المصالح والشفافية",
    code: "POL-ETH-03",
    dept: "الإدارة العامة",
    date: "2026",
    desc: "إقرارات الشفافية للمدراء والمهندسين المشرفين على التعاقدات والمناقصات والتوريد.",
  },
  {
    title: "معايير الامتثال لمتطلبات المركز الوطني",
    code: "POL-NCNP-04",
    dept: "تمكين القطاع غير الربحي",
    date: "2026",
    desc: "المواءمة الدورية مع تعاميم ولوائح المركز الوطني لتنمية القطاع غير الربحي والهيئة العامة للأوقاف.",
  },
];

export default function GovernanceDashboard() {
  const [auditLogs, setAuditLogs] =
    useState<AuditLogRecord[]>(SEEDED_AUDIT_LOGS);
  const [activeTab, setActiveTab] = useState<"logs" | "rbac" | "policies">(
    "logs"
  );
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    let active = true;
    void (async () => {
      try {
        const res = await fetch("/api/governance/audit");
        const data = await res.json();
        if (active && data.logs) setAuditLogs(data.logs);
      } catch {
        // Ignored
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const filteredLogs = auditLogs.filter(
    (log) =>
      log.actorName.includes(searchTerm) ||
      log.details.includes(searchTerm) ||
      log.actionType.includes(searchTerm) ||
      log.entityId.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E2ECF5] bg-white p-6 sm:flex-row sm:items-center">
        <div>
          <Badge
            variant="secondary"
            className="mb-2 gap-1.5 border border-[#47A3B8]/30 bg-[#47A3B8]/15 px-2.5 py-0.5 text-xs font-medium text-[#163063]"
          >
            <ShieldCheck className="size-3.5 text-[#2360A5]" />
            الحوكمة المؤسسية والرقابة الرشيدة
          </Badge>
          <h1 className="text-2xl font-bold text-[#163063]">
            مركز الحوكمة وسجل الرقابة والتدقيق الشامل
          </h1>
          <p className="mt-1 text-sm text-[#475569]">
            توثيق الحركات الحساسة، تطبيق مصفوفة الصلاحيات{" "}
            <span dir="ltr" className="inline-block whitespace-nowrap">
              (RBAC)
            </span>
            ، ومواءمة اللوائح المؤسسية.
          </p>
        </div>

        <Badge
          variant="secondary"
          className="w-fit gap-2 border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-2 text-xs font-semibold text-emerald-700"
        >
          <span className="size-2 rounded-full bg-emerald-500" />
          نظام الرقابة مفعّل
        </Badge>
      </div>

      {/* 4 KPI Cards (gap-6, p-6) */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#E2ECF5] bg-white p-6">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-medium text-[#475569]">
              مؤشر الامتثال المؤسسي
            </span>
            <ShieldCheck className="size-5 text-emerald-600" />
          </div>
          <div className="font-mono text-3xl font-bold text-[#163063] tabular-nums">
            <span dir="ltr" className="inline-block whitespace-nowrap">
              100%
            </span>
          </div>
          <p className="mt-2 text-xs text-emerald-700">
            مطابقة كاملة للأنظمة السعودية
          </p>
        </div>

        <div className="rounded-2xl border border-[#E2ECF5] bg-white p-6">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-medium text-[#475569]">
              العمليات الرقابية الموثقة
            </span>
            <History className="size-5 text-[#2360A5]" />
          </div>
          <div className="font-mono text-3xl font-bold text-[#163063] tabular-nums">
            <span dir="ltr" className="inline-block whitespace-nowrap">
              {auditLogs.length}
            </span>
          </div>
          <p className="mt-2 text-xs text-[#475569]">
            سجل تدقيق غير قابل للتعديل
          </p>
        </div>

        <div className="rounded-2xl border border-[#E2ECF5] bg-white p-6">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-medium text-[#475569]">
              مصفوفة الصلاحيات
            </span>
            <Lock className="size-5 text-[#47A3B8]" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span
              dir="ltr"
              className="inline-block whitespace-nowrap font-mono text-3xl font-bold text-[#163063] tabular-nums"
            >
              4
            </span>
            <span className="text-sm font-medium text-[#475569]">أدوار</span>
          </div>
          <p className="mt-2 text-xs text-[#2360A5]">صلاحيات معزولة بالكامل</p>
        </div>

        <div className="rounded-2xl border border-[#E2ECF5] bg-white p-6">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-medium text-[#475569]">
              اللوائح والسياسات
            </span>
            <FileCheck2 className="size-5 text-amber-600" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span
              dir="ltr"
              className="inline-block whitespace-nowrap font-mono text-3xl font-bold text-[#163063] tabular-nums"
            >
              6
            </span>
            <span className="text-sm font-medium text-[#475569]">سياسات</span>
          </div>
          <p className="mt-2 text-xs text-[#475569]">
            محدّثة لعام{" "}
            <span
              dir="ltr"
              className="inline-block whitespace-nowrap font-mono"
            >
              2026
            </span>
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#E2ECF5] pb-3">
        {[
          { id: "logs", label: "سجل التدقيق والرقابة الفورية" },
          { id: "rbac", label: "مصفوفة الصلاحيات (RBAC)" },
          { id: "policies", label: "مستودع السياسات واللوائح" },
        ].map((tab) => (
          <button
            type="button"
            key={tab.id}
            onClick={() => setActiveTab(tab.id as "logs" | "rbac" | "policies")}
            className={cn(
              "rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm",
              activeTab === tab.id
                ? "bg-[#163063] text-white"
                : "text-[#475569] hover:bg-white hover:text-[#163063]"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab 1: Audit Trail Table (h-12 rows) */}
      {activeTab === "logs" && (
        <div className="overflow-hidden rounded-2xl border border-[#E2ECF5] bg-white">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2ECF5] bg-[#F8FAFC] px-6 py-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#163063]">
              <History className="size-4 text-[#2360A5]" />
              <span>سجل الحركات الإدارية والرقابية اللحظي</span>
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-[#475569]" />
              <input
                type="text"
                placeholder="بحث في الحركات أو الموظف..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="h-9 w-full rounded-xl border border-[#CBD5E1] bg-white pr-10 pl-3 text-xs text-[#163063] placeholder:text-[#475569]/60 focus-visible:border-[#2360A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4]/40"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-right text-sm">
              <thead className="border-b border-[#E2ECF5] bg-[#F8FAFC] text-xs font-semibold text-[#475569]">
                <tr className="h-12">
                  <th className="px-4 py-3.5">الموظف القائم بالإجراء</th>
                  <th className="px-4 py-3.5">الدور الوظيفي</th>
                  <th className="px-4 py-3.5">نوع الإجراء</th>
                  <th className="px-4 py-3.5">المعرّف</th>
                  <th className="px-4 py-3.5">تفاصيل الحركة</th>
                  <th className="px-4 py-3.5">التاريخ والوقت</th>
                </tr>
              </thead>
              <tbody>
                {filteredLogs.map((log) => (
                  <tr
                    key={log.id}
                    className="h-12 border-b border-[#E2ECF5] transition-colors last:border-b-0 hover:bg-[#F8FAFC]"
                  >
                    <td className="px-4 py-3.5 text-xs font-semibold text-[#1E293B]">
                      {log.actorName}
                    </td>
                    <td className="px-4 py-3.5">
                      <Badge
                        variant="secondary"
                        className="border border-slate-500/20 bg-slate-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-[#475569]"
                      >
                        <span
                          dir="ltr"
                          className="inline-block whitespace-nowrap"
                        >
                          {log.actorRole}
                        </span>
                      </Badge>
                    </td>
                    <td className="px-4 py-3.5">
                      <Badge
                        variant="secondary"
                        className="border border-[#2360A5]/20 bg-[#2360A5]/10 px-2.5 py-0.5 text-xs font-medium text-[#2360A5]"
                      >
                        {log.actionType}
                      </Badge>
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        dir="ltr"
                        className="inline-block whitespace-nowrap font-mono text-xs font-semibold text-[#163063]"
                      >
                        {log.entityId}
                      </span>
                    </td>
                    <td className="max-w-md px-4 py-3.5 text-xs text-[#475569]">
                      {log.details}
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        dir="ltr"
                        className="inline-block whitespace-nowrap font-mono text-xs text-[#475569]"
                      >
                        {log.timestamp}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 2: RBAC Matrix Table (h-12 rows) */}
      {activeTab === "rbac" && (
        <div className="overflow-hidden rounded-2xl border border-[#E2ECF5] bg-white">
          <div className="border-b border-[#E2ECF5] bg-[#F8FAFC] p-6">
            <h2 className="text-base font-semibold text-[#163063]">
              مصفوفة الصلاحيات والحوكمة المزدوجة
            </h2>
            <p className="mt-1 text-xs text-[#475569]">
              توزيع الصلاحيات الإدارية والرقابية المعتمدة عبر الخادم وقاعدة
              البيانات
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-right text-sm">
              <thead className="border-b border-[#E2ECF5] bg-[#F8FAFC] text-xs font-semibold text-[#475569]">
                <tr className="h-12">
                  <th className="px-4 py-3.5">الوحدة / الشاشة</th>
                  <th className="px-4 py-3.5 text-center">
                    المشرف العام{" "}
                    <span
                      dir="ltr"
                      className="inline-block whitespace-nowrap font-mono text-[11px]"
                    >
                      (super_admin)
                    </span>
                  </th>
                  <th className="px-4 py-3.5 text-center">
                    مدير القطاع{" "}
                    <span
                      dir="ltr"
                      className="inline-block whitespace-nowrap font-mono text-[11px]"
                    >
                      (sector_manager)
                    </span>
                  </th>
                  <th className="px-4 py-3.5 text-center">
                    محرر المعرفة{" "}
                    <span
                      dir="ltr"
                      className="inline-block whitespace-nowrap font-mono text-[11px]"
                    >
                      (marjea_editor)
                    </span>
                  </th>
                  <th className="px-4 py-3.5 text-center">
                    مراجع الحوكمة{" "}
                    <span
                      dir="ltr"
                      className="inline-block whitespace-nowrap font-mono text-[11px]"
                    >
                      (governance_reviewer)
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {RBAC_ROWS.map((row) => (
                  <tr
                    key={row.module}
                    className="h-12 border-b border-[#E2ECF5] transition-colors last:border-b-0 hover:bg-[#F8FAFC]"
                  >
                    <td className="px-4 py-3.5 text-xs font-semibold text-[#1E293B]">
                      {row.module}
                    </td>
                    <td className="px-4 py-3.5 text-center text-xs font-medium text-emerald-700">
                      {row.sa}
                    </td>
                    <td className="px-4 py-3.5 text-center text-xs text-[#2360A5]">
                      {row.sm}
                    </td>
                    <td className="px-4 py-3.5 text-center text-xs text-[#475569]">
                      {row.me}
                    </td>
                    <td className="px-4 py-3.5 text-center text-xs font-medium text-[#163063]">
                      {row.gr}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: Policies Grid */}
      {activeTab === "policies" && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {POLICIES.map((pol) => (
            <div
              key={pol.code}
              className="flex flex-col justify-between rounded-2xl border border-[#E2ECF5] bg-white p-6 transition-colors hover:border-[#3488C4]"
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <Badge
                    variant="secondary"
                    className="border border-[#2360A5]/20 bg-[#2360A5]/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#2360A5]"
                  >
                    <span dir="ltr" className="inline-block whitespace-nowrap">
                      {pol.code}
                    </span>
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-700"
                  >
                    معتمد{" "}
                    <span
                      dir="ltr"
                      className="inline-block whitespace-nowrap font-mono"
                    >
                      {pol.date}
                    </span>
                  </Badge>
                </div>
                <h3 className="text-base font-semibold leading-snug text-[#1E293B]">
                  {pol.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                  {pol.desc}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#E2ECF5] pt-4 text-xs">
                <span className="font-medium text-[#2360A5]">
                  الجهة الإشرافية: {pol.dept}
                </span>
                <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
                  <CheckCircle2 className="size-3.5" />
                  <span>سارية ومطبقة</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
