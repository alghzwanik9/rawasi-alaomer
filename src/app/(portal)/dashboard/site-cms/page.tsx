"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ExternalLink,
  Eye,
  EyeOff,
  FolderKanban,
  Megaphone,
  Pencil,
  Plus,
  RefreshCw,
  ShieldAlert,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { DEMO_USERS, getCurrentUser, UserProfile } from "@/data/portalAuth";
import {
  ANNOUNCEMENT_TONE_META,
  AnnouncementTone,
  SiteAnnouncement,
} from "@/lib/siteAnnouncements";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const INPUT_CLASS =
  "h-10 w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 text-sm text-[#163063] placeholder:text-[#475569]/60 focus-visible:border-[#2360A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4]/40";

const TEXTAREA_CLASS =
  "w-full rounded-xl border border-[#CBD5E1] bg-white p-3.5 text-sm leading-relaxed text-[#163063] placeholder:text-[#475569]/60 focus-visible:border-[#2360A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4]/40";

const PREVIEW_TONE_STYLES: Record<
  AnnouncementTone,
  { wrapper: string; badge: string; text: string; cta: string }
> = {
  info: {
    wrapper: "border border-[#E2ECF5] bg-[#F2F8FC] text-[#163063]",
    badge: "border border-[#47A3B8]/35 bg-white text-[#163063]",
    text: "text-[#475569]",
    cta: "text-[#2360A5]",
  },
  highlight: {
    wrapper: "border border-[#163063] bg-[#163063] text-white",
    badge: "border border-[#47A3B8]/40 bg-[#47A3B8]/20 text-white",
    text: "text-[#E2ECF5]",
    cta: "text-[#7DD3E8]",
  },
  urgent: {
    wrapper: "border border-amber-200 bg-amber-50 text-amber-950",
    badge: "border border-amber-300 bg-white text-amber-800",
    text: "text-amber-900/85",
    cta: "text-amber-900",
  },
};

export default function SiteAnnouncementsCmsPage() {
  const [currentUser, setCurrentUser] = useState<UserProfile>(
    DEMO_USERS.super_admin
  );
  const [announcements, setAnnouncements] = useState<SiteAnnouncement[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [accessDeniedMsg, setAccessDeniedMsg] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Modal state for Create / Edit
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formTitle, setFormTitle] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [formBadge, setFormBadge] = useState("إعلان");
  const [formCtaLabel, setFormCtaLabel] = useState("");
  const [formCtaUrl, setFormCtaUrl] = useState("");
  const [formTone, setFormTone] = useState<AnnouncementTone>("info");
  const [formOrder, setFormOrder] = useState(0);
  const [formActive, setFormActive] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const loadAnnouncements = useCallback(async () => {
    setIsLoading(true);
    setAccessDeniedMsg(null);
    try {
      const res = await fetch("/api/site-announcements?scope=admin", {
        cache: "no-store",
      });
      const data = await res.json();
      if (res.status === 401 || res.status === 403) {
        setAnnouncements([]);
        setAccessDeniedMsg(
          data.error ||
            "إدارة الإعلانات والواجهة العامة محصورة بصلاحية المدير العام فقط."
        );
        return;
      }
      if (data.success && Array.isArray(data.announcements)) {
        setAnnouncements(data.announcements);
      } else {
        toast.error(data.error || "تعذر جلب الإعلانات.");
      }
    } catch {
      toast.error("حدث خطأ أثناء الاتصال بالخادم.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const sync = () => {
      setCurrentUser(getCurrentUser());
      void loadAnnouncements();
    };
    queueMicrotask(sync);
    window.addEventListener("rao-role-changed", sync);
    return () => window.removeEventListener("rao-role-changed", sync);
  }, [loadAnnouncements]);

  const openCreateModal = () => {
    setEditingId(null);
    setFormTitle("");
    setFormMessage("");
    setFormBadge("إعلان");
    setFormCtaLabel("");
    setFormCtaUrl("");
    setFormTone("info");
    setFormOrder(0);
    setFormActive(true);
    setIsModalOpen(true);
  };

  const openEditModal = (item: SiteAnnouncement) => {
    setEditingId(item.id);
    setFormTitle(item.title);
    setFormMessage(item.message);
    setFormBadge(item.badgeLabel);
    setFormCtaLabel(item.ctaLabel || "");
    setFormCtaUrl(item.ctaUrl || "");
    setFormTone(item.tone);
    setFormOrder(item.displayOrder);
    setFormActive(item.isActive);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const payload = {
        ...(editingId ? { id: editingId } : {}),
        title: formTitle.trim(),
        message: formMessage.trim(),
        badgeLabel: formBadge.trim() || "إعلان",
        ctaLabel: formCtaLabel.trim() || null,
        ctaUrl: formCtaUrl.trim() || null,
        tone: formTone,
        displayOrder: Number(formOrder) || 0,
        isActive: formActive,
      };
      const res = await fetch("/api/site-announcements", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        toast.error(data.error || "تعذر حفظ الإعلان.");
        return;
      }

      if (editingId) {
        setAnnouncements((prev) =>
          prev.map((a) => (a.id === editingId ? data.announcement : a))
        );
        toast.success("تم تحديث الإعلان ونشره في الواجهة العامة.");
      } else {
        setAnnouncements((prev) => [data.announcement, ...prev]);
        toast.success("تم إضافة الإعلان بنجاح.");
      }
      setIsModalOpen(false);
    } catch {
      toast.error("حدث خطأ أثناء حفظ الإعلان.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleToggleActive = async (item: SiteAnnouncement) => {
    try {
      const res = await fetch("/api/site-announcements", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item.id, isActive: !item.isActive }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        toast.error(data.error || "تعذر تحديث حالة الإعلان.");
        return;
      }
      setAnnouncements((prev) =>
        prev.map((a) => (a.id === item.id ? data.announcement : a))
      );
      toast.success(
        data.announcement.isActive
          ? "تم تفعيل الإعلان وإظهاره أعلى الموقع العام."
          : "تم إخفاء الإعلان من الواجهة العامة."
      );
    } catch {
      toast.error("تعذر الاتصال بالخادم.");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(
        `/api/site-announcements?id=${encodeURIComponent(id)}`,
        { method: "DELETE" }
      );
      const data = await res.json();
      if (!res.ok || !data.success) {
        toast.error(data.error || "تعذر حذف الإعلان.");
        return;
      }
      setAnnouncements((prev) => prev.filter((a) => a.id !== id));
      setConfirmDeleteId(null);
      toast.success("تم حذف الإعلان بنجاح.");
    } catch {
      toast.error("حدث خطأ أثناء الحذف.");
    }
  };

  const isAdmin = currentUser.role === "super_admin";
  const activeCount = announcements.filter((a) => a.isActive).length;
  const previewStyle = PREVIEW_TONE_STYLES[formTone];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E2ECF5] bg-white p-6 md:flex-row md:items-center">
        <div>
          <div className="mb-1 flex flex-wrap items-center gap-2.5">
            <h1 className="flex items-center gap-2 text-2xl font-bold text-[#163063]">
              <Megaphone className="size-6 text-[#2360A5]" />
              <span>الإعلانات والواجهة العامة</span>
            </h1>
            <Badge
              variant="secondary"
              className="border border-[#47A3B8]/30 bg-[#47A3B8]/15 px-2.5 py-0.5 text-xs font-semibold text-[#163063]"
            >
              محصور بالأدمن فقط
            </Badge>
          </div>
          <p className="text-sm text-[#475569]">
            إضافة وتعديل ونشر شريط الإعلانات العلوي في الموقع العام مباشرة عبر
            قاعدة بيانات Supabase.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            asChild
            variant="outline"
            className="border-[#CBD5E1] bg-white text-[#163063] hover:bg-[#F2F8FC]"
          >
            <Link href="/" target="_blank">
              <span>معاينة الرئيسية</span>
              <ExternalLink className="size-3.5" />
            </Link>
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={loadAnnouncements}
            disabled={isLoading}
            className="border-[#CBD5E1] bg-white text-[#163063] hover:bg-[#F2F8FC]"
          >
            <RefreshCw className={cn("size-4", isLoading && "animate-spin")} />
            <span>تحديث</span>
          </Button>
          {isAdmin && (
            <Button
              type="button"
              onClick={openCreateModal}
              className="bg-[#163063] text-white hover:bg-[#2360A5]"
            >
              <Plus className="size-4" />
              <span>إعلان جديد</span>
            </Button>
          )}
        </div>
      </div>

      {/* Quick Link Banner to Projects CMS */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#3488C4]/30 bg-[#F2F8FC] p-6 md:flex-row md:items-center">
        <div className="flex items-start gap-3.5">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[#E2ECF5] bg-white text-[#2360A5]">
            <FolderKanban className="size-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-[#163063]">
              إدارة «مشاريعنا» وصور العرض
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              لإضافة أو تعديل أو حذف المشاريع ورفع صورها ونشرها في الصفحة
              الرئيسية وصفحة <span dir="ltr" className="font-mono">/projects</span>،
              انتقل إلى أداة المشاريع.
            </p>
          </div>
        </div>
        <Button
          asChild
          className="w-fit shrink-0 bg-[#163063] text-white hover:bg-[#2360A5]"
        >
          <Link href="/dashboard/projects">
            <span>فتح إدارة المشاريع</span>
            <ArrowLeft className="size-4" />
          </Link>
        </Button>
      </div>

      {/* Access Denied Banner */}
      {accessDeniedMsg && (
        <div
          role="alert"
          className="flex items-center gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-6 text-sm text-amber-900"
        >
          <ShieldAlert className="size-5 shrink-0 text-amber-600" />
          <span>{accessDeniedMsg}</span>
        </div>
      )}

      {/* KPI Strip */}
      {!accessDeniedMsg && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {[
            {
              label: "إجمالي الإعلانات",
              value: announcements.length,
              hint: "محفوظة في Supabase",
              color: "text-[#163063]",
            },
            {
              label: "إعلانات نشطة بالواجهة",
              value: activeCount,
              hint: "يظهر الأعلى أولوية فوق الهيدر",
              color: "text-emerald-700",
            },
            {
              label: "مخفية / مسودات",
              value: announcements.length - activeCount,
              hint: "جاهزة للتفعيل عند الحاجة",
              color: "text-[#475569]",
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
      )}

      {/* Announcements List */}
      {!accessDeniedMsg && (
        <div className="overflow-hidden rounded-2xl border border-[#E2ECF5] bg-white">
          <div className="flex items-center justify-between border-b border-[#E2ECF5] p-6">
            <div>
              <h2 className="text-lg font-semibold text-[#163063]">
                قائمة الإعلانات
              </h2>
              <p className="mt-0.5 text-xs text-[#475569]">
                عند تفعيل أكثر من إعلان، يُعرض الإعلان ذو رقم الترتيب الأصغر
                (الأحدث في حال التساوي) أعلى جميع الصفحات العامة.
              </p>
            </div>
          </div>

          {isLoading ? (
            <div className="p-12 text-center text-sm text-[#475569]">
              جاري تحميل الإعلانات...
            </div>
          ) : announcements.length === 0 ? (
            <div className="p-12 text-center">
              <Megaphone className="mx-auto size-8 text-[#47A3B8]" />
              <p className="mt-3 text-sm font-semibold text-[#163063]">
                لا توجد إعلانات مضافة حالياً
              </p>
              <p className="mt-1 text-xs text-[#475569]">
                تظهر الواجهة العامة بدون شريط إعلانات إلى حين إضافة وتفعيل إعلان
                جديد.
              </p>
              {isAdmin && (
                <Button
                  type="button"
                  onClick={openCreateModal}
                  className="mt-5 bg-[#163063] text-white hover:bg-[#2360A5]"
                >
                  <Plus className="size-4" />
                  <span>إضافة أول إعلان</span>
                </Button>
              )}
            </div>
          ) : (
            <div className="divide-y divide-[#E2ECF5]">
              {announcements.map((item) => {
                const toneMeta = ANNOUNCEMENT_TONE_META[item.tone];
                return (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between gap-4 p-6 transition-colors hover:bg-[#F8FAFC] md:flex-row md:items-center"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge
                          variant="secondary"
                          className={cn(
                            "border px-2.5 py-0.5 text-[11px] font-semibold",
                            toneMeta.badgeClass
                          )}
                        >
                          {item.badgeLabel}
                        </Badge>
                        <span className="text-sm font-bold text-[#163063]">
                          {item.title}
                        </span>
                        <span
                          dir="ltr"
                          className="inline-block whitespace-nowrap rounded border border-[#E2ECF5] bg-[#F2F8FC] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#475569]"
                        >
                          ترتيب: {item.displayOrder}
                        </span>
                      </div>

                      {item.message && (
                        <p className="text-xs leading-relaxed text-[#475569]">
                          {item.message}
                        </p>
                      )}

                      {item.ctaLabel && item.ctaUrl && (
                        <p className="text-xs text-[#2360A5]">
                          زر الدعوة: <span className="font-semibold">{item.ctaLabel}</span>{" "}
                          <span dir="ltr" className="font-mono text-[11px] text-[#475569]">
                            ({item.ctaUrl})
                          </span>
                        </p>
                      )}
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleToggleActive(item)}
                        className={cn(
                          "inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors",
                          item.isActive
                            ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20"
                            : "border-[#CBD5E1] bg-white text-[#475569] hover:bg-[#F2F8FC]"
                        )}
                      >
                        {item.isActive ? (
                          <>
                            <Eye className="size-3.5" />
                            <span>ظاهر بالموقع</span>
                          </>
                        ) : (
                          <>
                            <EyeOff className="size-3.5" />
                            <span>مخفي</span>
                          </>
                        )}
                      </button>

                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => openEditModal(item)}
                        className="border-[#CBD5E1] bg-white text-xs text-[#163063]"
                      >
                        <Pencil className="size-3.5" />
                        <span>تعديل</span>
                      </Button>

                      {confirmDeleteId === item.id ? (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleDelete(item.id)}
                            className="rounded-xl bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700"
                          >
                            تأكيد
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="rounded-xl border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs text-[#475569]"
                          >
                            إلغاء
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(item.id)}
                          aria-label="حذف الإعلان"
                          className="inline-flex items-center justify-center rounded-xl border border-red-200 bg-red-50 p-2 text-red-700 hover:bg-red-100"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Create / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1D2B]/40 p-4 backdrop-blur-[1px]">
          <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#E2ECF5] bg-white shadow-xl">
            <div className="flex shrink-0 items-center justify-between border-b border-[#E2ECF5] bg-[#163063] px-6 py-4 text-white">
              <h2 className="text-sm font-semibold">
                {editingId ? "تعديل الإعلان" : "إضافة إعلان جديد للواجهة العامة"}
              </h2>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="إغلاق"
                className="rounded-lg p-1 text-white/80 hover:bg-white/10 hover:text-white"
              >
                <X className="size-5" />
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-4 overflow-y-auto p-6 text-xs"
            >
              {/* Live Preview */}
              <div className="space-y-1.5">
                <p className="font-semibold text-[#475569]">معاينة الشريط:</p>
                <div
                  className={cn(
                    "flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-xl px-4 py-2.5 text-center text-xs",
                    previewStyle.wrapper
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                      previewStyle.badge
                    )}
                  >
                    <Megaphone className="size-3" />
                    <span>{formBadge || "إعلان"}</span>
                  </span>
                  <span className="font-semibold">
                    {formTitle || "عنوان الإعلان يظهر هنا"}
                  </span>
                  {formMessage && (
                    <span className={previewStyle.text}>{formMessage}</span>
                  )}
                  {formCtaLabel && (
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 font-semibold underline underline-offset-4",
                        previewStyle.cta
                      )}
                    >
                      <span>{formCtaLabel}</span>
                      <ArrowLeft className="size-3" />
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block font-semibold text-[#163063]">
                    عنوان الإعلان *
                  </label>
                  <input
                    type="text"
                    required
                    minLength={3}
                    maxLength={140}
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    placeholder="مثال: إطلاق باقة التحول الرقمي للجمعيات"
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-semibold text-[#163063]">
                    نص الشارة
                  </label>
                  <input
                    type="text"
                    maxLength={24}
                    value={formBadge}
                    onChange={(e) => setFormBadge(e.target.value)}
                    placeholder="إعلان / جديد"
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block font-semibold text-[#163063]">
                  تفاصيل مختصرة (اختياري)
                </label>
                <textarea
                  rows={2}
                  maxLength={320}
                  value={formMessage}
                  onChange={(e) => setFormMessage(e.target.value)}
                  placeholder="وصف قصير يظهر بجانب العنوان في الشاشات المتوسطة والكبيرة..."
                  className={TEXTAREA_CLASS}
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block font-semibold text-[#163063]">
                    نص الزر / الرابط (اختياري)
                  </label>
                  <input
                    type="text"
                    maxLength={40}
                    value={formCtaLabel}
                    onChange={(e) => setFormCtaLabel(e.target.value)}
                    placeholder="مثال: اعرف التفاصيل"
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-semibold text-[#163063]">
                    الرابط (داخلي مثل /projects أو https://)
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    maxLength={500}
                    value={formCtaUrl}
                    onChange={(e) => setFormCtaUrl(e.target.value)}
                    placeholder="/projects"
                    className={cn(INPUT_CLASS, "font-mono text-left")}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block font-semibold text-[#163063]">
                    نمط العرض
                  </label>
                  <select
                    value={formTone}
                    onChange={(e) =>
                      setFormTone(e.target.value as AnnouncementTone)
                    }
                    className={INPUT_CLASS}
                  >
                    {Object.entries(ANNOUNCEMENT_TONE_META).map(([k, meta]) => (
                      <option key={k} value={k}>
                        {meta.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block font-semibold text-[#163063]">
                    ترتيب الأولوية (الأصغر يظهر أولاً)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={999}
                    dir="ltr"
                    value={formOrder}
                    onChange={(e) => setFormOrder(Number(e.target.value))}
                    className={cn(INPUT_CLASS, "font-mono text-right")}
                  />
                </div>
              </div>

              <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#E2ECF5] bg-[#F2F8FC]/60 p-3 text-xs text-[#163063]">
                <input
                  type="checkbox"
                  checked={formActive}
                  onChange={(e) => setFormActive(e.target.checked)}
                  className="size-4 rounded border-[#CBD5E1]"
                />
                <span>تفعيل الإعلان وإظهاره للزوار في أعلى الموقع العام فوراً</span>
              </label>

              <div className="flex items-center justify-end gap-2 border-t border-[#E2ECF5] pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsModalOpen(false)}
                >
                  إلغاء
                </Button>
                <Button
                  type="submit"
                  disabled={isSaving}
                  className="bg-[#163063] text-white hover:bg-[#2360A5]"
                >
                  {isSaving
                    ? "جاري الحفظ..."
                    : editingId
                      ? "حفظ التعديلات"
                      : "نشر وحفظ الإعلان"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
