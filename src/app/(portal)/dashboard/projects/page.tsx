"use client";

import React, { useState, useEffect } from "react";
import {
  Briefcase,
  Plus,
  Eye,
  EyeOff,
  CheckCircle2,
  Building2,
  MapPin,
  X,
} from "lucide-react";
import {
  PortfolioProject,
  SEEDED_PORTFOLIO_PROJECTS,
} from "@/data/portalEnterpriseSeed";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const INPUT_CLASS =
  "h-10 w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 text-sm text-[#163063] placeholder:text-[#475569]/60 focus-visible:border-[#2360A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4]/40";

export default function ProjectsShowcaseCMS() {
  const [projects, setProjects] = useState<PortfolioProject[]>(
    SEEDED_PORTFOLIO_PROJECTS
  );
  const [selectedSector, setSelectedSector] = useState<string>("all");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [activePhotoView, setActivePhotoView] = useState<
    Record<string, "after" | "before">
  >({});
  const [successMsg, setSuccessMsg] = useState("");

  const [newProject, setNewProject] = useState({
    title: "",
    sectorSlug: "contracting",
    clientName: "",
    city: "الرياض",
    budgetRange: "1,000,000 ريال",
    summary: "",
    scopeText:
      "الأعمال الإنشائية والهيكلية\nالتشطيبات المعمارية الفاخرة\nاستيفاء أنظمة السلامة والدفاع المدني",
    beforeImage:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
    afterImage:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
    status: "completed",
    isPublished: true,
  });

  useEffect(() => {
    let active = true;
    void (async () => {
      try {
        const res = await fetch("/api/projects");
        const data = await res.json();
        if (active && data.projects) {
          setProjects(data.projects);
        }
      } catch {
        // Ignored
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const handleTogglePublish = async (id: string, currentStatus: boolean) => {
    const nextStatus = !currentStatus;
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, isPublished: nextStatus } : p))
    );

    try {
      await fetch("/api/projects", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, isPublished: nextStatus }),
      });
      setSuccessMsg(
        nextStatus
          ? "تم نشر المشروع في البوابة العامة بنجاح!"
          : "تم إخفاء المشروع من البوابة العامة بنجاح."
      );
      setTimeout(() => setSuccessMsg(""), 3500);
    } catch {
      // Offline fallback
    }
  };

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const scopeArray = newProject.scopeText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);

      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...newProject,
          scope: scopeArray,
        }),
      });
      const data = await res.json();
      if (data.success && data.project) {
        setProjects((prev) => [data.project, ...prev]);
        setSuccessMsg(`تمت إضافة المشروع (${newProject.title}) بنجاح!`);
        setTimeout(() => setSuccessMsg(""), 4000);
        setIsAddModalOpen(false);
        setNewProject({
          title: "",
          sectorSlug: "contracting",
          clientName: "",
          city: "الرياض",
          budgetRange: "1,000,000 ريال",
          summary: "",
          scopeText:
            "الأعمال الإنشائية والهيكلية\nالتشطيبات المعمارية الفاخرة\nاستيفاء أنظمة السلامة والدفاع المدني",
          beforeImage:
            "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
          afterImage:
            "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
          status: "completed",
          isPublished: true,
        });
      }
    } catch {
      // Offline
    }
  };

  const filteredProjects =
    selectedSector === "all"
      ? projects
      : projects.filter((p) => p.sectorSlug === selectedSector);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E2ECF5] bg-white p-6 sm:flex-row sm:items-center">
        <div>
          <Badge
            variant="secondary"
            className="mb-2 gap-1.5 border border-[#47A3B8]/30 bg-[#47A3B8]/15 px-2.5 py-0.5 text-xs font-medium text-[#163063]"
          >
            <Briefcase className="size-3.5 text-[#2360A5]" />
            محفظة المشاريع ونماذج تسليم المفتاح
          </Badge>
          <h1 className="text-2xl font-bold text-[#163063]">
            معرض المشاريع المنفذة وإدارة النشر
          </h1>
          <p className="mt-1 text-sm text-[#475569]">
            توثيق المشاريع، مقارنة صور قبل وبعد التسليم، والتحكم بالنشر في
            البوابة العامة.
          </p>
        </div>

        <Button
          type="button"
          size="lg"
          onClick={() => setIsAddModalOpen(true)}
          className="w-fit shrink-0 bg-[#163063] text-white hover:bg-[#2360A5]"
        >
          <Plus className="size-4" />
          <span>إضافة مشروع جديد</span>
        </Button>
      </div>

      {/* Success Toast */}
      {successMsg && (
        <div
          role="status"
          className="flex items-center gap-2.5 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-800"
        >
          <CheckCircle2 className="size-4 shrink-0 text-emerald-600" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* 4 KPI Cards (gap-6, p-6) */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#E2ECF5] bg-white p-6">
          <div className="text-xs font-medium text-[#475569]">
            إجمالي المشاريع الموثقة
          </div>
          <div className="mt-2 font-mono text-3xl font-bold text-[#163063] tabular-nums">
            <span dir="ltr" className="inline-block whitespace-nowrap">
              {projects.length}
            </span>
          </div>
          <p className="mt-2 text-xs text-[#475569]">عبر كافة القطاعات</p>
        </div>

        <div className="rounded-2xl border border-[#E2ECF5] bg-white p-6">
          <div className="text-xs font-medium text-[#475569]">
            المشاريع المكتملة
          </div>
          <div className="mt-2 font-mono text-3xl font-bold text-emerald-700 tabular-nums">
            <span dir="ltr" className="inline-block whitespace-nowrap">
              {projects.filter((p) => p.status === "completed").length}
            </span>
          </div>
          <p className="mt-2 text-xs text-emerald-700">مسلّمة ومعتمدة</p>
        </div>

        <div className="rounded-2xl border border-[#E2ECF5] bg-white p-6">
          <div className="text-xs font-medium text-[#475569]">
            قيد التنفيذ الميداني
          </div>
          <div className="mt-2 font-mono text-3xl font-bold text-[#2360A5] tabular-nums">
            <span dir="ltr" className="inline-block whitespace-nowrap">
              {projects.filter((p) => p.status === "in_progress").length}
            </span>
          </div>
          <p className="mt-2 text-xs text-[#475569]">متابعة أسبوعية</p>
        </div>

        <div className="rounded-2xl border border-[#E2ECF5] bg-white p-6">
          <div className="text-xs font-medium text-[#475569]">
            معروضة بالبوابة العامة
          </div>
          <div className="mt-2 font-mono text-3xl font-bold text-[#47A3B8] tabular-nums">
            <span dir="ltr" className="inline-block whitespace-nowrap">
              {projects.filter((p) => p.isPublished).length}
            </span>
          </div>
          <p className="mt-2 text-xs text-[#475569]">منشورة للعملاء</p>
        </div>
      </div>

      {/* Sector Filter Bar */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#E2ECF5] pb-3">
        {[
          { id: "all", label: "كافة القطاعات" },
          { id: "contracting", label: "المقاولات والإنشاء" },
          { id: "supply", label: "التجهيز والتوريد" },
          { id: "tech", label: "التقنية والحلول الذكية" },
          { id: "operations", label: "التشغيل والصيانة" },
          { id: "community", label: "التنمية غير الربحية" },
        ].map((sec) => (
          <button
            type="button"
            key={sec.id}
            onClick={() => setSelectedSector(sec.id)}
            className={cn(
              "rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors",
              selectedSector === sec.id
                ? "bg-[#163063] text-white"
                : "border border-[#E2ECF5] bg-white text-[#475569] hover:bg-[#F2F8FC] hover:text-[#163063]"
            )}
          >
            {sec.label}
          </button>
        ))}
      </div>

      {/* Projects Visual Cards Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((p) => {
          const photoMode = activePhotoView[p.id] || "after";

          return (
            <div
              key={p.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2ECF5] bg-white transition-colors hover:border-[#3488C4]"
            >
              <div>
                {/* Before/After Photo Frame */}
                <div className="relative h-48 overflow-hidden bg-[#F2F8FC]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photoMode === "after" ? p.afterImage : p.beforeImage}
                    alt={p.title}
                    className="h-full w-full object-cover"
                  />

                  <span className="absolute top-3 right-3 rounded-lg border border-white/20 bg-[#163063]/85 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                    {p.sectorName}
                  </span>

                  <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-lg border border-[#E2ECF5] bg-white/95 p-1 text-[11px] backdrop-blur-sm">
                    <button
                      type="button"
                      onClick={() =>
                        setActivePhotoView((prev) => ({
                          ...prev,
                          [p.id]: "before",
                        }))
                      }
                      className={cn(
                        "rounded px-2 py-0.5 font-semibold transition-colors",
                        photoMode === "before"
                          ? "bg-[#163063] text-white"
                          : "text-[#475569] hover:text-[#163063]"
                      )}
                    >
                      قبل
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActivePhotoView((prev) => ({
                          ...prev,
                          [p.id]: "after",
                        }))
                      }
                      className={cn(
                        "rounded px-2 py-0.5 font-semibold transition-colors",
                        photoMode === "after"
                          ? "bg-[#163063] text-white"
                          : "text-[#475569] hover:text-[#163063]"
                      )}
                    >
                      بعد التسليم
                    </button>
                  </div>
                </div>

                {/* Body */}
                <div className="space-y-3 p-6">
                  <div>
                    <h3 className="line-clamp-2 text-base font-semibold leading-snug text-[#1E293B]">
                      {p.title}
                    </h3>
                    <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[#475569]">
                      <span className="inline-flex items-center gap-1">
                        <Building2 className="size-3.5 text-[#2360A5]" />
                        <span>{p.clientName}</span>
                      </span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="size-3.5 text-[#475569]" />
                        <span>{p.city}</span>
                      </span>
                    </div>
                  </div>

                  <p className="line-clamp-2 text-xs leading-relaxed text-[#475569]">
                    {p.summary}
                  </p>

                  <div className="space-y-1 rounded-xl border border-[#E2ECF5] bg-[#F8FAFC] p-3.5 text-xs">
                    <div className="mb-1 font-semibold text-[#163063]">
                      نطاق الأعمال المنفذة:
                    </div>
                    {p.scope.slice(0, 3).map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-1.5 text-[#475569]"
                      >
                        <span className="text-[#47A3B8]">✓</span>
                        <span className="truncate">{item}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-1 text-xs">
                    <span className="text-[#475569]">القيمة التعاقدية:</span>
                    <span className="font-mono font-semibold text-[#163063]">
                      {p.budgetRange}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#E2ECF5] bg-[#F8FAFC] px-6 py-4">
                <Badge
                  variant="secondary"
                  className={cn(
                    "border px-2.5 py-0.5 text-xs font-medium",
                    p.status === "completed"
                      ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-700"
                      : "border-[#2360A5]/20 bg-[#2360A5]/10 text-[#2360A5]"
                  )}
                >
                  {p.status === "completed" ? "مكتمل ومسلّم" : "قيد التنفيذ"}
                </Badge>

                <button
                  type="button"
                  onClick={() => handleTogglePublish(p.id, p.isPublished)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
                    p.isPublished
                      ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20"
                      : "border-[#E2ECF5] bg-white text-[#475569] hover:bg-[#F2F8FC]"
                  )}
                >
                  {p.isPublished ? (
                    <>
                      <Eye className="size-3.5" />
                      <span>منشور</span>
                    </>
                  ) : (
                    <>
                      <EyeOff className="size-3.5" />
                      <span>مخفي</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Portfolio Summary Ledger Table (h-12 rows) */}
      <div className="overflow-hidden rounded-2xl border border-[#E2ECF5] bg-white">
        <div className="border-b border-[#E2ECF5] bg-[#F8FAFC] px-6 py-4">
          <h2 className="text-sm font-semibold text-[#163063]">
            سجل محفظة المشاريع المختصر
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-right text-sm">
            <thead className="border-b border-[#E2ECF5] bg-[#F8FAFC] text-xs font-semibold text-[#475569]">
              <tr className="h-12">
                <th className="px-4 py-3.5">المشروع</th>
                <th className="px-4 py-3.5">العميل</th>
                <th className="px-4 py-3.5">القطاع</th>
                <th className="px-4 py-3.5">المدينة</th>
                <th className="px-4 py-3.5">القيمة</th>
                <th className="px-4 py-3.5">حالة النشر</th>
              </tr>
            </thead>
            <tbody>
              {filteredProjects.map((p) => (
                <tr
                  key={`row-${p.id}`}
                  className="h-12 border-b border-[#E2ECF5] transition-colors last:border-b-0 hover:bg-[#F8FAFC]"
                >
                  <td className="px-4 py-3.5 text-xs font-semibold text-[#1E293B]">
                    {p.title}
                  </td>
                  <td className="px-4 py-3.5 text-xs text-[#475569]">
                    {p.clientName}
                  </td>
                  <td className="px-4 py-3.5 text-xs text-[#475569]">
                    {p.sectorName}
                  </td>
                  <td className="px-4 py-3.5 text-xs text-[#475569]">
                    {p.city}
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs font-semibold text-[#163063]">
                    {p.budgetRange}
                  </td>
                  <td className="px-4 py-3.5">
                    <Badge
                      variant="secondary"
                      className={cn(
                        "border px-2.5 py-0.5 text-xs font-medium",
                        p.isPublished
                          ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-700"
                          : "border-slate-500/20 bg-slate-500/10 text-[#475569]"
                      )}
                    >
                      {p.isPublished ? "منشور" : "مخفي"}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Project Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1D2B]/40 p-4 backdrop-blur-[1px]">
          <div className="flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-[#E2ECF5] bg-white shadow-xl">
            <div className="flex shrink-0 items-center justify-between border-b border-[#E2ECF5] bg-[#163063] px-6 py-4 text-white">
              <div className="flex items-center gap-2">
                <Briefcase className="size-4 text-[#47A3B8]" />
                <h3 className="text-sm font-semibold">
                  إضافة مشروع جديد لمحفظة رواسي العمر
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                aria-label="إغلاق"
                className="text-white/80 hover:text-white"
              >
                <X className="size-5" />
              </button>
            </div>

            <form
              onSubmit={handleAddProject}
              className="space-y-4 overflow-y-auto p-6 text-xs"
            >
              <div>
                <label className="mb-1.5 block font-semibold text-[#163063]">
                  عنوان المشروع
                </label>
                <input
                  type="text"
                  required
                  value={newProject.title}
                  onChange={(e) =>
                    setNewProject({ ...newProject, title: e.target.value })
                  }
                  placeholder="مثال: تأهيل وترميم المقر الوقفي المركزي"
                  className={INPUT_CLASS}
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block font-semibold text-[#163063]">
                    القطاع التنفيذي
                  </label>
                  <select
                    value={newProject.sectorSlug}
                    onChange={(e) =>
                      setNewProject({
                        ...newProject,
                        sectorSlug: e.target.value,
                      })
                    }
                    className={INPUT_CLASS}
                  >
                    <option value="contracting">
                      المقاولات والتطوير الإنشائي
                    </option>
                    <option value="supply">التجهيز والتوريد المتكامل</option>
                    <option value="tech">التقنية والحلول الذكية</option>
                    <option value="operations">التشغيل والصيانة</option>
                    <option value="community">التنمية غير الربحية</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block font-semibold text-[#163063]">
                    اسم العميل / الجهة
                  </label>
                  <input
                    type="text"
                    required
                    value={newProject.clientName}
                    onChange={(e) =>
                      setNewProject({
                        ...newProject,
                        clientName: e.target.value,
                      })
                    }
                    placeholder="وقف الشيخ ... أو جمعية ..."
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block font-semibold text-[#163063]">
                    المدينة
                  </label>
                  <input
                    type="text"
                    required
                    value={newProject.city}
                    onChange={(e) =>
                      setNewProject({ ...newProject, city: e.target.value })
                    }
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-semibold text-[#163063]">
                    القيمة التقديرية
                  </label>
                  <input
                    type="text"
                    required
                    value={newProject.budgetRange}
                    onChange={(e) =>
                      setNewProject({
                        ...newProject,
                        budgetRange: e.target.value,
                      })
                    }
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block font-semibold text-[#163063]">
                  نبذة عن المشروع
                </label>
                <textarea
                  rows={2}
                  required
                  value={newProject.summary}
                  onChange={(e) =>
                    setNewProject({ ...newProject, summary: e.target.value })
                  }
                  placeholder="وصف موجز للمشروع والأثر بعد التسليم..."
                  className="w-full rounded-xl border border-[#CBD5E1] bg-white p-3 text-sm text-[#163063] focus-visible:border-[#2360A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4]/40"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-semibold text-[#163063]">
                  نطاق العمل (بند في كل سطر)
                </label>
                <textarea
                  rows={3}
                  required
                  value={newProject.scopeText}
                  onChange={(e) =>
                    setNewProject({ ...newProject, scopeText: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#CBD5E1] bg-white p-3 text-sm text-[#163063] focus-visible:border-[#2360A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4]/40"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block font-semibold text-[#163063]">
                    رابط صورة (قبل)
                  </label>
                  <input
                    type="url"
                    dir="ltr"
                    required
                    value={newProject.beforeImage}
                    onChange={(e) =>
                      setNewProject({
                        ...newProject,
                        beforeImage: e.target.value,
                      })
                    }
                    className={cn(INPUT_CLASS, "font-mono text-left")}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-semibold text-[#163063]">
                    رابط صورة (بعد التسليم)
                  </label>
                  <input
                    type="url"
                    dir="ltr"
                    required
                    value={newProject.afterImage}
                    onChange={(e) =>
                      setNewProject({
                        ...newProject,
                        afterImage: e.target.value,
                      })
                    }
                    className={cn(INPUT_CLASS, "font-mono text-left")}
                  />
                </div>
              </div>

              <div className="flex shrink-0 items-center justify-end gap-2 border-t border-[#E2ECF5] pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsAddModalOpen(false)}
                >
                  إلغاء
                </Button>
                <Button
                  type="submit"
                  className="bg-[#163063] text-white hover:bg-[#2360A5]"
                >
                  حفظ ونشر المشروع
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
