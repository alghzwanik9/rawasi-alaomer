"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  ExternalLink,
  RotateCcw,
  Save,
  CheckCircle2,
  LayoutTemplate,
  Sparkles,
  Images,
  PanelTop,
  Upload,
  Plus,
  X,
  Building2,
  MapPin,
} from "lucide-react";
import {
  DEFAULT_SITE_CMS_CONFIG,
  SiteCmsConfig,
  SiteSectionId,
} from "@/data/siteCms";
import {
  PortfolioProject,
  SEEDED_PORTFOLIO_PROJECTS,
} from "@/data/portalEnterpriseSeed";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ActiveTab = "sections" | "hero" | "portfolio" | "navFooter";

const INPUT_CLASS =
  "h-10 w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 text-sm text-[#163063] placeholder:text-[#475569]/60 focus-visible:border-[#2360A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4]/40";

const TEXTAREA_CLASS =
  "w-full rounded-xl border border-[#CBD5E1] bg-white p-3.5 text-sm leading-relaxed text-[#163063] placeholder:text-[#475569]/60 focus-visible:border-[#2360A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4]/40";

function CharCounter({ current, max }: { current: number; max: number }) {
  const isNear = current >= max * 0.9;
  return (
    <span
      dir="ltr"
      className={cn(
        "inline-block whitespace-nowrap font-mono text-xs tabular-nums",
        isNear ? "font-semibold text-amber-600" : "text-[#475569]"
      )}
    >
      {current} / {max}
    </span>
  );
}

export default function SiteCmsDashboardPage() {
  const [config, setConfig] = useState<SiteCmsConfig>(
    structuredClone(DEFAULT_SITE_CMS_CONFIG)
  );
  const [projects, setProjects] = useState<PortfolioProject[]>(
    SEEDED_PORTFOLIO_PROJECTS
  );
  const [activeTab, setActiveTab] = useState<ActiveTab>("sections");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [toast, setToast] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  // Quick Add Project Modal
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newProject, setNewProject] = useState({
    title: "",
    sectorSlug: "contracting" as PortfolioProject["sectorSlug"],
    clientName: "",
    city: "الرياض",
    summary: "",
    beforeImage:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
    afterImage:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
  });

  const showNotice = (type: "success" | "error", text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 3500);
  };

  useEffect(() => {
    let active = true;
    void (async () => {
      try {
        const [cmsRes, projRes] = await Promise.all([
          fetch("/api/site-cms", { cache: "no-store" }),
          fetch("/api/projects", { cache: "no-store" }),
        ]);
        const cmsData = await cmsRes.json();
        const projData = await projRes.json();

        if (active && cmsData.success && cmsData.config) {
          setConfig(cmsData.config);
        }
        if (active && projData.success && Array.isArray(projData.projects)) {
          setProjects(projData.projects);
        }
      } catch {
        // Fallback to seeded defaults
      } finally {
        if (active) setIsLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const handleSaveConfig = async (nextConfig = config) => {
    setIsSaving(true);
    try {
      const res = await fetch("/api/site-cms", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nextConfig),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        showNotice("error", data.error || "تعذر حفظ التغييرات");
        return;
      }
      setConfig(data.config);
      showNotice("success", "تم حفظ وتحديث الواجهة الرئيسية بنجاح");
    } catch {
      showNotice("error", "حدث خطأ أثناء الاتصال بالخادم");
    } finally {
      setIsSaving(false);
    }
  };

  const handleResetDefault = async () => {
    setIsSaving(true);
    try {
      const res = await fetch("/api/site-cms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset" }),
      });
      const data = await res.json();
      if (res.ok && data.success && data.config) {
        setConfig(data.config);
        showNotice("success", "تمت استعادة الترتيب والمحتوى الافتراضي");
      } else {
        showNotice("error", data.error || "تعذر الاستعادة");
      }
    } catch {
      showNotice("error", "حدث خطأ أثناء الاستعادة");
    } finally {
      setIsSaving(false);
    }
  };

  const moveSection = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= config.sections.length) return;
    const nextSections = [...config.sections];
    const [moved] = nextSections.splice(index, 1);
    nextSections.splice(target, 0, moved);
    setConfig((prev) => ({ ...prev, sections: nextSections }));
  };

  const toggleSectionVisibility = (id: SiteSectionId) => {
    setConfig((prev) => ({
      ...prev,
      sections: prev.sections.map((s) =>
        s.id === id ? { ...s, visible: !s.visible } : s
      ),
    }));
  };

  const handleHeroImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      showNotice("error", "حجم الصورة يجب ألا يتجاوز 2 ميجابايت");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setConfig((prev) => ({
          ...prev,
          hero: { ...prev.hero, imageUrl: reader.result as string },
        }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleToggleProjectPublish = async (id: string, current: boolean) => {
    const nextStatus = !current;
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, isPublished: nextStatus } : p))
    );
    try {
      await fetch("/api/projects", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, isPublished: nextStatus }),
      });
      showNotice(
        "success",
        nextStatus ? "تم نشر العمل في الواجهة" : "تم إخفاء العمل من الواجهة"
      );
    } catch {
      showNotice("error", "تعذر تحديث حالة المشروع");
    }
  };

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProject.title.trim() || !newProject.clientName.trim()) {
      showNotice("error", "يرجى إدخال عنوان العمل واسم الجهة");
      return;
    }

    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...newProject,
          status: "completed",
          isPublished: true,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success && data.project) {
        setProjects((prev) => [data.project, ...prev]);
        setIsAddModalOpen(false);
        setNewProject({
          title: "",
          sectorSlug: "contracting",
          clientName: "",
          city: "الرياض",
          summary: "",
          beforeImage:
            "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
          afterImage:
            "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
        });
        showNotice("success", "تمت إضافة العمل ونشره في قسم أعمالنا");
      } else {
        showNotice("error", data.error || "تعذر إضافة العمل");
      }
    } catch {
      showNotice("error", "حدث خطأ أثناء الإضافة");
    }
  };

  const tabs: { id: ActiveTab; label: string; icon: React.ElementType }[] = [
    { id: "sections", label: "أقسام الصفحة الرئيسية", icon: LayoutTemplate },
    { id: "hero", label: "تعديل الهيرو", icon: Sparkles },
    { id: "portfolio", label: "أعمالنا بالصور", icon: Images },
    { id: "navFooter", label: "القائمة والفوتر", icon: PanelTop },
  ];

  return (
    <div dir="rtl" className="space-y-6">
      {/* Toast Notification */}
      {toast && (
        <div
          className={cn(
            "fixed bottom-6 left-6 z-50 flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-semibold shadow-lg",
            toast.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-red-200 bg-red-50 text-red-800"
          )}
        >
          <CheckCircle2 className="size-4 shrink-0" />
          <span>{toast.text}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E2ECF5] bg-white p-6 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <Badge
              variant="secondary"
              className="border border-[#3488C4]/20 bg-[#F2F8FC] text-xs font-semibold text-[#2360A5]"
            >
              CMS الواجهة
            </Badge>
            <h1 className="text-xl font-bold text-[#163063] sm:text-2xl">
              تزيين وإدارة الواجهة الرئيسية
            </h1>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
            تحكم بترتيب أقسام الموقع، إظهارها أو إخفائها، تعديل نصوص وصورة الهيرو،
            وإبراز معرض أعمالنا بالصور مباشرة على الصفحة الرئيسية.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            asChild
            variant="outline"
            className="border-[#CBD5E1] bg-white text-[#163063] hover:border-[#3488C4] hover:bg-[#F2F8FC]"
          >
            <Link href="/" target="_blank">
              <ExternalLink className="size-4" />
              <span>فتح الموقع</span>
            </Link>
          </Button>

          <Button
            onClick={() => void handleSaveConfig()}
            disabled={isSaving || isLoading}
            className="bg-[#163063] text-white hover:bg-[#2360A5]"
          >
            <Save className="size-4" />
            <span>{isSaving ? "جاري الحفظ..." : "حفظ التغييرات"}</span>
          </Button>
        </div>
      </div>

      {/* Tabs Bar */}
      <div className="flex flex-wrap gap-2 rounded-2xl border border-[#E2ECF5] bg-white p-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors",
                active
                  ? "bg-[#163063] text-white"
                  : "text-[#475569] hover:bg-[#F2F8FC] hover:text-[#163063]"
              )}
            >
              <Icon className="size-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Sections Ordering & Visibility */}
      {activeTab === "sections" && (
        <div className="rounded-2xl border border-[#E2ECF5] bg-white p-6">
          <div className="mb-5 flex flex-col justify-between gap-3 border-b border-[#E2ECF5] pb-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-[#163063]">
                ترتيب وإظهار أقسام الصفحة الرئيسية
              </h2>
              <p className="mt-1 text-xs text-[#475569]">
                استخدم أسهم الترتيب لتغيير موضع القسم أو زر الإخفاء لإخفائه عن
                الزوار مع إمكانية إرجاعه لاحقاً.
              </p>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => void handleResetDefault()}
              disabled={isSaving}
              className="w-fit border-[#CBD5E1] text-[#2360A5] hover:bg-[#F2F8FC]"
            >
              <RotateCcw className="size-3.5" />
              <span>استعادة الترتيب الأصلي</span>
            </Button>
          </div>

          <div className="space-y-3">
            {config.sections.map((section, idx) => (
              <div
                key={section.id}
                className={cn(
                  "flex flex-col justify-between gap-4 rounded-xl border p-4 transition-colors sm:flex-row sm:items-center",
                  section.visible
                    ? "border-[#E2ECF5] bg-[#F2F8FC]/40"
                    : "border-dashed border-[#CBD5E1] bg-slate-50/70 opacity-75"
                )}
              >
                <div className="flex items-start gap-3.5">
                  <span
                    dir="ltr"
                    className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-[#E2ECF5] bg-white font-mono text-xs font-bold text-[#2360A5]"
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold text-[#163063]">
                        {section.title}
                      </h3>
                      {!section.visible && (
                        <Badge
                          variant="secondary"
                          className="bg-slate-200/70 text-[11px] text-slate-600"
                        >
                          مخفي عن الزوار
                        </Badge>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-[#475569]">
                      {section.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-1 rounded-lg border border-[#E2ECF5] bg-white p-1">
                    <button
                      type="button"
                      onClick={() => moveSection(idx, -1)}
                      disabled={idx === 0}
                      aria-label="تحريك لأعلى"
                      className="rounded-md p-1.5 text-[#163063] hover:bg-[#F2F8FC] disabled:opacity-30"
                    >
                      <ArrowUp className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveSection(idx, 1)}
                      disabled={idx === config.sections.length - 1}
                      aria-label="تحريك لأسفل"
                      className="rounded-md p-1.5 text-[#163063] hover:bg-[#F2F8FC] disabled:opacity-30"
                    >
                      <ArrowDown className="size-3.5" />
                    </button>
                  </div>

                  {(section.id === "hero" || section.id === "portfolio") && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setActiveTab(
                          section.id === "hero" ? "hero" : "portfolio"
                        )
                      }
                      className="border-[#CBD5E1] bg-white text-[#163063] hover:border-[#3488C4]"
                    >
                      تعديل
                    </Button>
                  )}

                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => toggleSectionVisibility(section.id)}
                    className={cn(
                      "gap-1.5",
                      section.visible
                        ? "border-[#CBD5E1] bg-white text-[#475569] hover:text-[#163063]"
                        : "border-[#3488C4] bg-[#F2F8FC] text-[#2360A5]"
                    )}
                  >
                    {section.visible ? (
                      <>
                        <EyeOff className="size-3.5" />
                        <span>إخفاء</span>
                      </>
                    ) : (
                      <>
                        <Eye className="size-3.5" />
                        <span>إظهار</span>
                      </>
                    )}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Hero Editor */}
      {activeTab === "hero" && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-5 rounded-2xl border border-[#E2ECF5] bg-white p-6 lg:col-span-7">
            <h2 className="border-b border-[#E2ECF5] pb-3 text-lg font-bold text-[#163063]">
              نصوص الهيرو الرئيسي
            </h2>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="text-xs font-semibold text-[#1E293B]">
                  عنوان الهيرو الصغير (الشارة)
                </label>
                <CharCounter current={config.hero.badgeText.length} max={50} />
              </div>
              <input
                type="text"
                maxLength={50}
                value={config.hero.badgeText}
                onChange={(e) =>
                  setConfig((prev) => ({
                    ...prev,
                    hero: { ...prev.hero, badgeText: e.target.value },
                  }))
                }
                className={INPUT_CLASS}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="text-xs font-semibold text-[#1E293B]">
                    عنوان الهيرو سطر 1
                  </label>
                  <CharCounter
                    current={config.hero.titleLine1.length}
                    max={40}
                  />
                </div>
                <input
                  type="text"
                  maxLength={40}
                  value={config.hero.titleLine1}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      hero: { ...prev.hero, titleLine1: e.target.value },
                    }))
                  }
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="text-xs font-semibold text-[#1E293B]">
                    سطر 2 قبل التمييز
                  </label>
                  <CharCounter
                    current={config.hero.titleLine2Prefix.length}
                    max={24}
                  />
                </div>
                <input
                  type="text"
                  maxLength={24}
                  value={config.hero.titleLine2Prefix}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      hero: { ...prev.hero, titleLine2Prefix: e.target.value },
                    }))
                  }
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="text-xs font-semibold text-[#1E293B]">
                  كلمة الهيرو المميزة
                </label>
                <CharCounter
                  current={config.hero.highlightWord.length}
                  max={30}
                />
              </div>
              <input
                type="text"
                maxLength={30}
                value={config.hero.highlightWord}
                onChange={(e) =>
                  setConfig((prev) => ({
                    ...prev,
                    hero: { ...prev.hero, highlightWord: e.target.value },
                  }))
                }
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="text-xs font-semibold text-[#1E293B]">
                  الوصف التعريفي تحت العنوان
                </label>
                <CharCounter current={config.hero.subtitle.length} max={220} />
              </div>
              <textarea
                rows={3}
                maxLength={220}
                value={config.hero.subtitle}
                onChange={(e) =>
                  setConfig((prev) => ({
                    ...prev,
                    hero: { ...prev.hero, subtitle: e.target.value },
                  }))
                }
                className={TEXTAREA_CLASS}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#1E293B]">
                  نص الزر الرئيسي
                </label>
                <input
                  type="text"
                  maxLength={30}
                  value={config.hero.primaryCtaLabel}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      hero: { ...prev.hero, primaryCtaLabel: e.target.value },
                    }))
                  }
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#1E293B]">
                  نص الزر الثانوي
                </label>
                <input
                  type="text"
                  maxLength={30}
                  value={config.hero.secondaryCtaLabel}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      hero: { ...prev.hero, secondaryCtaLabel: e.target.value },
                    }))
                  }
                  className={INPUT_CLASS}
                />
              </div>
            </div>
          </div>

          {/* Hero Image Preview & Upload */}
          <div className="space-y-4 rounded-2xl border border-[#E2ECF5] bg-white p-6 lg:col-span-5">
            <h2 className="border-b border-[#E2ECF5] pb-3 text-lg font-bold text-[#163063]">
              صورة الهيرو والمعاينة
            </h2>

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#E2ECF5] bg-[#F2F8FC]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={config.hero.imageUrl}
                alt="معاينة صورة الهيرو"
                className="size-full object-cover"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#163063] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#2360A5]">
                <Upload className="size-3.5" />
                <span>اختيار صورة جديدة</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleHeroImageUpload}
                  className="hidden"
                />
              </label>
              <span className="text-xs text-[#475569]">
                JPG أو PNG أو WEBP — حد 2 ميجابايت
              </span>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#1E293B]">
                أو أدخل رابط الصورة مباشرة
              </label>
              <input
                type="text"
                dir="ltr"
                value={config.hero.imageUrl}
                onChange={(e) =>
                  setConfig((prev) => ({
                    ...prev,
                    hero: { ...prev.hero, imageUrl: e.target.value },
                  }))
                }
                className={cn(INPUT_CLASS, "font-mono text-xs")}
              />
            </div>

            <div className="grid grid-cols-1 gap-3 border-t border-[#E2ECF5] pt-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#1E293B]">
                  عنوان البطاقة العائمة على الصورة
                </label>
                <input
                  type="text"
                  maxLength={50}
                  value={config.hero.captionLabel}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      hero: { ...prev.hero, captionLabel: e.target.value },
                    }))
                  }
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#1E293B]">
                  وصف البطاقة العائمة
                </label>
                <input
                  type="text"
                  maxLength={80}
                  value={config.hero.captionTitle}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      hero: { ...prev.hero, captionTitle: e.target.value },
                    }))
                  }
                  className={INPUT_CLASS}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Portfolio ("أعمالنا بالصور") */}
      {activeTab === "portfolio" && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-[#E2ECF5] bg-white p-6">
            <h2 className="mb-4 border-b border-[#E2ECF5] pb-3 text-lg font-bold text-[#163063]">
              إعدادات قسم «أعمالنا» على الواجهة
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#1E293B]">
                  الشارة العلوية للقسم
                </label>
                <input
                  type="text"
                  maxLength={50}
                  value={config.portfolioSection.badgeText}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      portfolioSection: {
                        ...prev.portfolioSection,
                        badgeText: e.target.value,
                      },
                    }))
                  }
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#1E293B]">
                  عنوان القسم الرئيسي
                </label>
                <input
                  type="text"
                  maxLength={60}
                  value={config.portfolioSection.title}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      portfolioSection: {
                        ...prev.portfolioSection,
                        title: e.target.value,
                      },
                    }))
                  }
                  className={INPUT_CLASS}
                />
              </div>
              <div className="md:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold text-[#1E293B]">
                  الوصف المختصر للقسم
                </label>
                <textarea
                  rows={2}
                  maxLength={200}
                  value={config.portfolioSection.subtitle}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      portfolioSection: {
                        ...prev.portfolioSection,
                        subtitle: e.target.value,
                      },
                    }))
                  }
                  className={TEXTAREA_CLASS}
                />
              </div>
            </div>
          </div>

          {/* Projects List with Photos */}
          <div className="rounded-2xl border border-[#E2ECF5] bg-white p-6">
            <div className="mb-5 flex flex-col justify-between gap-3 border-b border-[#E2ECF5] pb-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-base font-bold text-[#163063]">
                  الأعمال المعروضة بالصور ({projects.length})
                </h3>
                <p className="mt-0.5 text-xs text-[#475569]">
                  يمكنك نشر أو إخفاء أي عمل، أو إضافة عمل جديد بالصور ليظهر فوراً
                  في الصفحة الرئيسية.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  asChild
                  className="border-[#CBD5E1] text-[#163063]"
                >
                  <Link href="/dashboard/projects">إدارة المعرض الكامل</Link>
                </Button>
                <Button
                  type="button"
                  size="sm"
                  onClick={() => setIsAddModalOpen(true)}
                  className="bg-[#163063] text-white hover:bg-[#2360A5]"
                >
                  <Plus className="size-4" />
                  <span>إضافة عمل بالصور</span>
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((proj) => (
                <div
                  key={proj.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-[#E2ECF5] bg-[#F2F8FC]/30"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E2ECF5] bg-[#F2F8FC]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={proj.afterImage || proj.beforeImage}
                      alt={proj.title}
                      className="size-full object-cover"
                    />
                    <span
                      className={cn(
                        "absolute top-2.5 right-2.5 rounded-lg px-2.5 py-1 text-[11px] font-semibold",
                        proj.isPublished
                          ? "bg-emerald-50/95 text-emerald-700 border border-emerald-200"
                          : "bg-slate-100/95 text-slate-600 border border-slate-200"
                      )}
                    >
                      {proj.isPublished ? "منشور بالواجهة" : "مخفي"}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <h4 className="line-clamp-2 text-sm font-bold text-[#163063]">
                        {proj.title}
                      </h4>
                      <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[#475569]">
                        <span className="inline-flex items-center gap-1">
                          <Building2 className="size-3.5 text-[#3488C4]" />
                          {proj.clientName}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="size-3.5 text-[#47A3B8]" />
                          {proj.city}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 border-t border-[#E2ECF5] pt-3">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          void handleToggleProjectPublish(
                            proj.id,
                            proj.isPublished
                          )
                        }
                        className="w-full border-[#CBD5E1] bg-white text-[#163063] hover:border-[#3488C4]"
                      >
                        {proj.isPublished ? (
                          <>
                            <EyeOff className="size-3.5" />
                            <span>إخفاء من الواجهة</span>
                          </>
                        ) : (
                          <>
                            <Eye className="size-3.5" />
                            <span>نشر في الواجهة</span>
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Nav & Footer */}
      {activeTab === "navFooter" && (
        <div className="rounded-2xl border border-[#E2ECF5] bg-white p-6">
          <h2 className="mb-4 border-b border-[#E2ECF5] pb-3 text-lg font-bold text-[#163063]">
            إعدادات القائمة العلوية والفوتر
          </h2>
          <div className="grid max-w-2xl grid-cols-1 gap-5">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#1E293B]">
                نص زر الإجراء في القائمة العلوية
              </label>
              <input
                type="text"
                maxLength={30}
                value={config.navFooter.navCtaLabel}
                onChange={(e) =>
                  setConfig((prev) => ({
                    ...prev,
                    navFooter: {
                      ...prev.navFooter,
                      navCtaLabel: e.target.value,
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="text-xs font-semibold text-[#1E293B]">
                  النص التعريفي في الفوتر
                </label>
                <CharCounter
                  current={config.navFooter.footerTagline.length}
                  max={180}
                />
              </div>
              <textarea
                rows={3}
                maxLength={180}
                value={config.navFooter.footerTagline}
                onChange={(e) =>
                  setConfig((prev) => ({
                    ...prev,
                    navFooter: {
                      ...prev.navFooter,
                      footerTagline: e.target.value,
                    },
                  }))
                }
                className={TEXTAREA_CLASS}
              />
            </div>
          </div>
        </div>
      )}

      {/* Quick Add Project Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl border border-[#E2ECF5] bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between border-b border-[#E2ECF5] pb-3">
              <h3 className="text-base font-bold text-[#163063]">
                إضافة عمل جديد بالصور
              </h3>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="rounded-lg p-1.5 text-[#475569] hover:bg-[#F2F8FC]"
              >
                <X className="size-4" />
              </button>
            </div>

            <form onSubmit={(e) => void handleAddProject(e)} className="space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#1E293B]">
                  عنوان المشروع / العمل *
                </label>
                <input
                  type="text"
                  required
                  value={newProject.title}
                  onChange={(e) =>
                    setNewProject((p) => ({ ...p, title: e.target.value }))
                  }
                  placeholder="مثال: تأهيل وتجهيز المقر الإداري لجمعية..."
                  className={INPUT_CLASS}
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#1E293B]">
                    اسم الجهة / العميل *
                  </label>
                  <input
                    type="text"
                    required
                    value={newProject.clientName}
                    onChange={(e) =>
                      setNewProject((p) => ({
                        ...p,
                        clientName: e.target.value,
                      }))
                    }
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#1E293B]">
                    المدينة
                  </label>
                  <input
                    type="text"
                    value={newProject.city}
                    onChange={(e) =>
                      setNewProject((p) => ({ ...p, city: e.target.value }))
                    }
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#1E293B]">
                  القطاع
                </label>
                <select
                  value={newProject.sectorSlug}
                  onChange={(e) =>
                    setNewProject((p) => ({
                      ...p,
                      sectorSlug: e.target
                        .value as PortfolioProject["sectorSlug"],
                    }))
                  }
                  className={INPUT_CLASS}
                >
                  <option value="contracting">المقاولات والتطوير الإنشائي</option>
                  <option value="supply">التجهيز والتوريد المتكامل</option>
                  <option value="tech">التقنية والحلول الذكية</option>
                  <option value="operations">التشغيل والصيانة وإدارة المرافق</option>
                  <option value="community">التنمية المجتمعية</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#1E293B]">
                  ملخص العمل
                </label>
                <textarea
                  rows={2}
                  value={newProject.summary}
                  onChange={(e) =>
                    setNewProject((p) => ({ ...p, summary: e.target.value }))
                  }
                  className={TEXTAREA_CLASS}
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#1E293B]">
                    رابط صورة بعد التنفيذ
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={newProject.afterImage}
                    onChange={(e) =>
                      setNewProject((p) => ({
                        ...p,
                        afterImage: e.target.value,
                      }))
                    }
                    className={cn(INPUT_CLASS, "font-mono text-xs")}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#1E293B]">
                    رابط صورة قبل التنفيذ
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={newProject.beforeImage}
                    onChange={(e) =>
                      setNewProject((p) => ({
                        ...p,
                        beforeImage: e.target.value,
                      }))
                    }
                    className={cn(INPUT_CLASS, "font-mono text-xs")}
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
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
                  حفظ ونشر العمل
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
