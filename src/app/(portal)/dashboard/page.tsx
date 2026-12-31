"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Inbox,
  Landmark,
  Building,
  FolderKanban,
  LayoutTemplate,
  ArrowLeft,
  MessageCircle,
  ExternalLink,
  Users,
  Briefcase,
  ShieldCheck,
  CalendarClock,
} from "lucide-react";
import { InquiryRecord } from "@/app/api/inquiries/route";
import { DEMO_USERS, getCurrentUser, UserProfile } from "@/data/portalAuth";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function DashboardOverviewPage() {
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [publicProjectsCount, setPublicProjectsCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState<UserProfile>(
    DEMO_USERS.super_admin
  );

  const fetchOverviewData = async () => {
    try {
      const [inqRes, projRes] = await Promise.all([
        fetch("/api/inquiries", { cache: "no-store" }),
        fetch("/api/ecosystem/projects", { cache: "no-store" }).catch(() => null),
      ]);
      if (inqRes.ok) {
        const data = await inqRes.json();
        if (data.success && Array.isArray(data.inquiries)) {
          setInquiries(data.inquiries);
        } else {
          setInquiries([]);
        }
      } else {
        setInquiries([]);
      }
      if (projRes && projRes.ok) {
        const projData = await projRes.json();
        if (projData.success && Array.isArray(projData.projects)) {
          setPublicProjectsCount(
            projData.projects.filter((p: { isPublic?: boolean }) => p.isPublic).length
          );
        }
      }
    } catch (e) {
      console.error("Failed to load overview data", e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const onRoleChange = () => {
      setCurrentUser(getCurrentUser());
      void fetchOverviewData();
    };
    queueMicrotask(onRoleChange);
    window.addEventListener("rao-role-changed", onRoleChange);
    return () => window.removeEventListener("rao-role-changed", onRoleChange);
  }, []);

  const totalInquiries = inquiries.length;
  const nonProfitInquiries = inquiries.filter(
    (i) => i.entityType === "charity" || i.entityType === "waqf"
  ).length;
  const corporateInquiries = inquiries.filter(
    (i) => i.entityType === "private" || i.entityType === "donor"
  ).length;

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "new":
        return (
          <Badge
            variant="secondary"
            className="border border-amber-500/20 bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-700"
          >
            جديد
          </Badge>
        );
      case "reviewing":
        return (
          <Badge
            variant="secondary"
            className="border border-[#2360A5]/20 bg-[#2360A5]/10 px-2.5 py-0.5 text-xs font-medium text-[#2360A5]"
          >
            قيد الدراسة
          </Badge>
        );
      case "contacted":
        return (
          <Badge
            variant="secondary"
            className="border border-[#47A3B8]/30 bg-[#47A3B8]/15 px-2.5 py-0.5 text-xs font-medium text-[#163063]"
          >
            تم التواصل
          </Badge>
        );
      case "proposal_sent":
        return (
          <Badge
            variant="secondary"
            className="border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-700"
          >
            تم إرسال العرض
          </Badge>
        );
      case "closed_won":
        return (
          <Badge
            variant="secondary"
            className="border border-emerald-600/25 bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-800"
          >
            مغلق بنجاح
          </Badge>
        );
      default:
        return (
          <Badge
            variant="secondary"
            className="border border-slate-500/20 bg-slate-500/10 px-2.5 py-0.5 text-xs font-medium text-[#475569]"
          >
            {status}
          </Badge>
        );
    }
  };

  const kpis = [
    {
      label: "إجمالي الطلبات المسجلة",
      value: isLoading ? "—" : String(totalInquiries),
      hint: "موثقة بأرقام مرجعية معتمدة",
      badge: "100%",
      icon: Inbox,
    },
    {
      label: "طلبات الجمعيات والأوقاف",
      value: isLoading ? "—" : String(nonProfitInquiries),
      hint: "الجمعيات الأهلية والأوقاف العائلية",
      icon: Landmark,
    },
    {
      label: "طلبات القطاع الخاص والتنموي",
      value: isLoading ? "—" : String(corporateInquiries),
      hint: "الحلول التقنية وتنفيذ المشاريع والجهات المانحة",
      icon: Building,
    },
    {
      label: "المشاريع المنشورة",
      value: isLoading ? "—" : String(publicProjectsCount),
      hint: "معروضة في قسم مشاريعنا بالموقع العام",
      icon: FolderKanban,
    },
  ];

  const modules = [
    {
      href: "/dashboard/hr",
      title: "الموارد البشرية والدوام",
      desc: "تسجيل الحضور الذاتي، ساعات العمل، وطلبات الإجازات ودليل الموظفين.",
      icon: Users,
    },
    {
      href: "/dashboard/projects",
      title: "المشاريع والمهام",
      desc: "متابعة المشاريع التنفيذية، المهام المرتبطة، والتحكم بالنشر العام.",
      icon: Briefcase,
    },
    {
      href: "/dashboard/meetings",
      title: "الاجتماعات والقرارات",
      desc: "جدولة الاجتماعات، تدوين المحاضر، وتحويل القرارات لمهام بنقرة واحدة.",
      icon: CalendarClock,
    },
    {
      href: "/dashboard/governance",
      title: "الحوكمة والرقابة",
      desc: "سجل التدقيق اللحظي، مصفوفة الصلاحيات ومستودع السياسات.",
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E2ECF5] bg-white p-6 md:flex-row md:items-center">
        <div>
          <Badge
            variant="secondary"
            className="mb-2 border border-[#3488C4]/20 bg-[#F2F8FC] px-3 py-0.5 text-xs font-medium text-[#2360A5]"
          >
            مرحباً، {currentUser?.name || "المسؤول"} — {currentUser?.roleTitle}
          </Badge>
          <h1 className="text-2xl font-bold leading-snug text-[#163063] md:text-3xl">
            مؤشرات الأداء وتأهيل المشاريع
          </h1>
          <p className="mt-1 text-sm leading-relaxed text-[#475569]">
            متابعة فورية لطلبات المشاريع الواردة، خطوط الإسناد، ومشاريعنا
            المنشورة في الواجهة العامة.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            asChild
            size="lg"
            className="bg-[#163063] text-white hover:bg-[#2360A5]"
          >
            <Link href="/dashboard/leads">
              <Inbox className="size-4" />
              <span>كافة طلبات الـ CRM</span>
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-[#CBD5E1] bg-white text-[#163063] hover:bg-[#F2F8FC]"
          >
            <Link href="/start-project" target="_blank">
              <span>اختبار نموذج تأهيل</span>
              <ExternalLink className="size-3.5" />
            </Link>
          </Button>
        </div>
      </div>

      {/* 4 KPI Cards (8px grid: gap-6, p-6) */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="rounded-2xl border border-[#E2ECF5] bg-white p-6 transition-colors hover:border-[#3488C4]"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs font-medium text-[#475569]">
                  {kpi.label}
                </span>
                <div className="flex size-10 items-center justify-center rounded-xl border border-[#E2ECF5] bg-[#F2F8FC] text-[#2360A5]">
                  <Icon className="size-5" />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span
                  dir="ltr"
                  className="inline-block whitespace-nowrap font-mono text-3xl font-bold tracking-tight text-[#163063] tabular-nums"
                >
                  {kpi.value}
                </span>
                {kpi.badge && (
                  <Badge
                    variant="secondary"
                    className="border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-700"
                  >
                    <span dir="ltr" className="inline-block whitespace-nowrap">
                      {kpi.badge}
                    </span>
                  </Badge>
                )}
              </div>
              <p className="mt-2 text-xs text-[#475569]">{kpi.hint}</p>
            </div>
          );
        })}
      </div>

      {/* Enterprise Operations Modules */}
      <div className="rounded-2xl border border-[#E2ECF5] bg-white p-6">
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold text-[#1E293B] md:text-xl">
              منظومة الحوكمة والتشغيل المؤسسي
            </h2>
            <p className="mt-0.5 text-sm text-[#475569]">
              الوحدات المركزية لإدارة الموارد البشرية، المشاريع، المبادرات،
              وسجلات الرقابة
            </p>
          </div>
          <Badge
            variant="secondary"
            className="w-fit border border-[#47A3B8]/30 bg-[#47A3B8]/15 px-3 py-1 text-xs font-medium text-[#163063]"
          >
            مفعّل بنظام الصلاحيات
          </Badge>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {modules.map((mod) => {
            const Icon = mod.icon;
            return (
              <Link
                key={mod.href}
                href={mod.href}
                className="group flex flex-col justify-between rounded-xl border border-[#E2ECF5] bg-[#F8FAFC] p-5 transition-all hover:border-[#3488C4] hover:bg-white"
              >
                <div>
                  <div className="mb-3 flex size-10 items-center justify-center rounded-xl border border-[#E2ECF5] bg-white text-[#2360A5]">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="flex items-center justify-between text-sm font-semibold text-[#1E293B] group-hover:text-[#163063]">
                    <span>{mod.title}</span>
                    <ArrowLeft className="size-3.5 text-[#2360A5] opacity-0 transition-opacity group-hover:opacity-100" />
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                    {mod.desc}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Recent Inquiries Table (min-h-12 rows, soft hover) */}
      <div className="overflow-hidden rounded-2xl border border-[#E2ECF5] bg-white">
        <div className="flex flex-col justify-between gap-3 border-b border-[#E2ECF5] p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold text-[#1E293B] md:text-xl">
              أحدث طلبات التأهيل الواردة
            </h2>
            <p className="mt-0.5 text-sm text-[#475569]">
              تصل الطلبات مباشرة من معالج بدء المشروع برقم مرجعي معتمد
            </p>
          </div>
          <Link
            href="/dashboard/leads"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2360A5] transition-colors hover:text-[#163063]"
          >
            <span>إدارة كافة الطلبات</span>
            <ArrowLeft className="size-3.5" />
          </Link>
        </div>

        {isLoading ? (
          <div className="p-8 text-center text-sm text-[#475569]">
            جاري تحميل الطلبات...
          </div>
        ) : inquiries.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#475569]">
            لا توجد طلبات مسجلة حالياً.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-right text-sm">
              <thead className="border-b border-[#E2ECF5] bg-[#F8FAFC] text-xs font-semibold text-[#475569]">
                <tr className="h-12">
                  <th className="px-4 py-3.5">الرقم المرجعي</th>
                  <th className="px-4 py-3.5">الجهة والنوع</th>
                  <th className="px-4 py-3.5">المسارات</th>
                  <th className="px-4 py-3.5">المدينة</th>
                  <th className="px-4 py-3.5">المسؤول</th>
                  <th className="px-4 py-3.5">الحالة</th>
                  <th className="px-4 py-3.5 text-center">التواصل</th>
                </tr>
              </thead>
              <tbody>
                {inquiries.slice(0, 5).map((inq) => (
                  <tr
                    key={inq.id}
                    className="h-12 border-b border-[#E2ECF5] transition-colors last:border-b-0 hover:bg-[#F8FAFC]"
                  >
                    <td className="px-4 py-3.5">
                      <span
                        dir="ltr"
                        className="inline-block whitespace-nowrap font-mono text-xs font-semibold text-[#163063]"
                      >
                        {inq.refId}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="text-sm font-semibold text-[#1E293B]">
                        {inq.entityName || inq.entityTypeName}
                      </p>
                      <span className="text-xs text-[#475569]">
                        {inq.entityTypeName}
                      </span>
                    </td>
                    <td className="max-w-[220px] px-4 py-3.5">
                      <span className="line-clamp-1 text-xs text-[#475569]">
                        {inq.serviceNames.join("، ")}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-[#475569]">
                      {inq.city}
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
                    <td className="px-4 py-3.5">{getStatusBadge(inq.status)}</td>
                    <td className="px-4 py-3.5 text-center">
                      <a
                        href={inq.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-700 transition-colors hover:bg-emerald-600 hover:text-white"
                      >
                        <MessageCircle className="size-3.5" />
                        <span>واتساب</span>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Quick Workflow Links */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {[
          {
            href: "/dashboard/leads",
            title: "متابعة مسار الـ CRM والعروض",
            desc: "تحديث حالات الطلبات من جديد إلى إرسال العروض وإغلاق المشاريع بنجاح.",
            cta: "فتح شاشة الطلبات",
            icon: Inbox,
          },
          {
            href: "/dashboard/site-cms",
            title: "الإعلانات والواجهة العامة",
            desc: "إضافة وتعديل ونشر الإعلانات وشريط الأخبار بالواجهة العامة.",
            cta: "إدارة الإعلانات والواجهة",
            icon: LayoutTemplate,
          },
          {
            href: "/dashboard/team",
            title: "فريق العمل ومصفوفة الصلاحيات",
            desc: "استعراض مصفوفة الصلاحيات لمديري القطاعات والمراجعين.",
            cta: "عرض الفريق والصلاحيات",
            icon: Users,
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.href}
              href={card.href}
              className="group flex flex-col justify-between rounded-2xl border border-[#E2ECF5] bg-white p-6 transition-all hover:border-[#3488C4]"
            >
              <div>
                <div className="mb-4 flex size-10 items-center justify-center rounded-xl border border-[#E2ECF5] bg-[#F2F8FC] text-[#2360A5]">
                  <Icon className="size-5" />
                </div>
                <h3 className="text-base font-semibold text-[#1E293B] group-hover:text-[#163063]">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                  {card.desc}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2360A5]">
                <span>{card.cta}</span>
                <ArrowLeft className="size-3.5" />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
