"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Clock,
  Building2,
  FileText,
  Download,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  ArrowLeft,
  Share2,
  Check,
  FileSpreadsheet,
} from "lucide-react";
import { Procedure } from "@/data/marjeaSeed";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { OFFICIAL_CONTACT } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface UnifiedProcedureCardProps {
  procedure: Procedure;
  isStandalone?: boolean;
}

export function UnifiedProcedureCard({
  procedure,
  isStandalone = false,
}: UnifiedProcedureCardProps) {
  const [downloadedId, setDownloadedId] = useState<string | null>(null);
  const [downloadCounts, setDownloadCounts] = useState<Record<string, number>>(
    {}
  );
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    let isMounted = true;
    fetch(`/api/marjea/templates/download?procedureId=${procedure.id}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!isMounted || !data?.templates) return;
        const counts: Record<string, number> = {};
        for (const tmpl of data.templates) {
          if (tmpl.id && typeof tmpl.download_count === "number") {
            counts[tmpl.id] = tmpl.download_count;
          }
        }
        setDownloadCounts((prev) => ({ ...prev, ...counts }));
      })
      .catch(() => {});
    return () => {
      isMounted = false;
    };
  }, [procedure.id]);

  const downloadFallbackDoc = (
    filename: string,
    title?: string,
    description?: string
  ) => {
    if (typeof window === "undefined") return;
    const content = `================================================================================
شركة رواسي العمر للاستشارات والتنفيذ المتكامل | منصة مرجع الجمعيات الأهلية
النموذج الاسترشادي: ${title || filename}
كود الإجراء: ${procedure.code} - ${procedure.title}
تاريخ التحديث: ${procedure.lastUpdated}
الجهة المشرفة: ${procedure.authority}
================================================================================

[نبذة عن النموذج]:
${description || procedure.shortSummary}

[المتطلبات المسبقة]:
${procedure.prerequisites.items.map((it) => `• ${it.headline}: ${it.detail}`).join("\n")}

[الخطوات التنفيذية المعتمدة]:
${procedure.steps
  .map(
    (st) =>
      `الخطوة ${st.stepNumber}: ${st.title}\n- المرجع: ${st.officialInfo.reference}\n- إرشاد رواسي العمر: ${st.advisoryTip.text}`
  )
  .join("\n\n")}

================================================================================
لطلب مساندة تنفيذية متكاملة:
هاتف / واتساب: ${OFFICIAL_CONTACT.display} | المنصة: https://rawasialomar.sa/start-project
================================================================================`;

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  const handleDownload = async (
    templateId: string,
    filename: string,
    title?: string,
    description?: string
  ) => {
    setDownloadedId(templateId);

    // 1. Asynchronously increment download_count in Supabase
    try {
      fetch("/api/marjea/templates/download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ templateId, filename }),
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data?.downloadCount) {
            setDownloadCounts((prev) => ({
              ...prev,
              [templateId]: data.downloadCount,
            }));
          }
        })
        .catch(() => {});
    } catch {}

    // 2. Fetch real file from public Supabase Storage bucket
    const supabaseUrl =
      process.env.NEXT_PUBLIC_SUPABASE_URL ||
      "https://qghyfyktqibycanncbkk.supabase.co";
    const storageFileUrl = `${supabaseUrl}/storage/v1/object/public/marjea-templates/${filename}`;

    try {
      const response = await fetch(storageFileUrl);
      if (response.ok) {
        const blob = await response.blob();
        const blobUrl = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = blobUrl;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(blobUrl);
      } else {
        downloadFallbackDoc(filename, title, description);
      }
    } catch {
      downloadFallbackDoc(filename, title, description);
    }

    setTimeout(() => {
      setDownloadedId(null);
    }, 2500);
  };

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(
        `${window.location.origin}/marjea/guide/${procedure.slug}`
      );
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  return (
    <article
      id="procedure-view"
      dir="rtl"
      className="scroll-mt-24 overflow-hidden rounded-2xl border border-[#E2ECF5] bg-white"
      data-purpose="unified-procedure-card"
    >
      {/* Procedure Header */}
      <div className="border-b border-[#E2ECF5] bg-[#F2F8FC]/60 p-6 md:p-8">
        <div className="mb-5 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge
              variant="secondary"
              className="border border-[#47A3B8]/30 bg-[#47A3B8]/10 px-3 py-1 text-xs font-semibold text-[#163063]"
            >
              {procedure.lastUpdated}
            </Badge>
            <Badge
              variant="secondary"
              className="border border-[#3488C4]/20 bg-[#F2F8FC] px-3 py-1 text-xs font-semibold text-[#2360A5]"
            >
              {procedure.category}
            </Badge>
            <span className="text-xs font-medium text-[#475569]">
              رمز الإجراء:{" "}
              <span
                dir="ltr"
                className="inline-block whitespace-nowrap font-mono font-semibold text-[#163063]"
              >
                {procedure.code}
              </span>
            </span>
          </div>

          {/* Meta Info & Action Controls */}
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <div className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2ECF5] bg-white px-3 py-1.5 text-[#1E293B]">
              <Clock className="size-4 text-[#2360A5]" />
              <span>
                زمن الإنجاز:{" "}
                <strong className="font-semibold text-[#163063]">
                  {procedure.expectedTime}
                </strong>
              </span>
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2ECF5] bg-white px-3 py-1.5 text-[#1E293B]">
              <Building2 className="size-4 text-[#2360A5]" />
              <span>
                الجهة المشرفة:{" "}
                <strong className="font-semibold text-[#163063]">
                  {procedure.authority}
                </strong>
              </span>
            </div>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleShare}
              title="نسخ رابط الإجراء المباشر"
              className="border-[#CBD5E1] bg-white text-[#163063] hover:bg-[#F2F8FC]"
            >
              {copiedLink ? (
                <>
                  <Check className="size-3.5 text-emerald-600" />
                  <span className="text-emerald-700">تم النسخ</span>
                </>
              ) : (
                <>
                  <Share2 className="size-3.5 text-[#2360A5]" />
                  <span>مشاركة</span>
                </>
              )}
            </Button>

            {!isStandalone && (
              <Button
                asChild
                variant="secondary"
                size="sm"
                className="border border-[#3488C4]/20 bg-[#F2F8FC] text-[#2360A5] hover:bg-[#E2ECF5]/60"
              >
                <Link href={`/marjea/guide/${procedure.slug}`}>
                  <span>صفحة مستقلة</span>
                  <ExternalLink className="size-3.5" />
                </Link>
              </Button>
            )}
          </div>
        </div>

        <h2 className="text-2xl font-bold leading-snug text-[#163063] md:text-3xl">
          إجراء: {procedure.title}
        </h2>
        <p className="mt-3 max-w-4xl text-[15px] font-normal leading-[1.65] text-[#475569] md:text-base">
          {procedure.fullDescription}
        </p>
      </div>

      <div className="space-y-12 p-6 md:p-8">
        {/* SECTION 1: Alert Box "اعرف قبل أن تبدأ" */}
        <section
          aria-labelledby="prerequisites-heading"
          className="rounded-2xl border border-[#47A3B8]/30 bg-[#47A3B8]/10 p-6 text-[#163063]"
        >
          <div className="flex items-start gap-4">
            <div className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#47A3B8]/20 text-[#163063]">
              <AlertCircle className="size-5 text-[#163063]" />
            </div>
            <div className="flex-1 text-right">
              <div className="mb-2 flex flex-wrap items-center gap-2.5">
                <h3
                  id="prerequisites-heading"
                  className="text-lg font-semibold text-[#163063] md:text-xl"
                >
                  {procedure.prerequisites.title}
                </h3>
                <Badge
                  variant="secondary"
                  className="border border-[#47A3B8]/30 bg-white/80 px-2.5 py-0.5 text-xs font-semibold text-[#163063]"
                >
                  {procedure.prerequisites.subtitle}
                </Badge>
              </div>
              <p className="mb-4 text-[15px] leading-[1.65] text-[#163063]/85">
                يجب استيفاء هذه المتطلبات المسبقة قبل إصدار أي خطاب أو المضي في
                الإجراء لتفادي بطلان القرارات أو تلقي ملاحظات رقابية:
              </p>
              <ul className="space-y-2.5 text-[15px] leading-[1.65]">
                {procedure.prerequisites.items.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[#47A3B8]" />
                    <span>
                      <strong className="font-semibold text-[#163063]">
                        {item.headline}:
                      </strong>{" "}
                      <span className="text-[#163063]/85">{item.detail}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION 2: Sequential Step-by-Step Execution Stepper */}
        <section aria-labelledby="steps-heading">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h3
              id="steps-heading"
              className="text-lg font-semibold text-[#1E293B] md:text-xl"
            >
              مسار التنفيذ المرحلي المتسلسل (خطوة بخطوة)
            </h3>
            <Badge
              variant="secondary"
              className="border border-[#3488C4]/20 bg-[#F2F8FC] px-3 py-1 text-xs font-semibold text-[#2360A5]"
            >
              <span
                dir="ltr"
                className="inline-block whitespace-nowrap font-mono"
              >
                {String(procedure.steps.length).padStart(2, "0")}
              </span>{" "}
              خطوات متتالية
            </Badge>
          </div>

          <div className="space-y-6">
            {procedure.steps.map((step) => {
              const stepCode = String(step.stepNumber).padStart(2, "0");
              return (
                <div
                  key={step.stepNumber}
                  className="rounded-2xl border border-[#E2ECF5] bg-white p-6 text-right transition-colors hover:border-[#3488C4]"
                >
                  <div className="mb-4 flex items-start gap-4">
                    <span
                      dir="ltr"
                      className="inline-flex size-10 shrink-0 items-center justify-center whitespace-nowrap rounded-xl border border-[#3488C4]/20 bg-[#F2F8FC] font-mono text-sm font-bold text-[#163063] tabular-nums"
                    >
                      {stepCode}
                    </span>
                    <div className="space-y-1.5">
                      <h4 className="text-lg font-semibold text-[#1E293B]">
                        {step.title}
                      </h4>
                      <p className="text-[15px] font-normal leading-[1.65] text-[#475569]">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Strict Visual Separation: المعلومة الرسمية vs الخبرة الإرشادية */}
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {/* Box 1: المعلومة الرسمية (Deep Navy #163063 accent badge) */}
                    <div className="rounded-xl border border-[#E2ECF5] border-r-4 border-r-[#163063] bg-[#F2F8FC]/60 p-4">
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center rounded-md bg-[#163063] px-2.5 py-0.5 text-xs font-semibold text-white">
                          {step.officialInfo.badge}
                        </span>
                        <span className="text-xs font-semibold text-[#163063]">
                          {step.officialInfo.reference}
                        </span>
                      </div>
                      <p className="text-sm leading-[1.65] text-[#475569]">
                        {step.officialInfo.text}
                      </p>
                    </div>

                    {/* Box 2: الخبرة الإرشادية من رواسي العمر (Soft Teal #47A3B8 translucent tint) */}
                    <div className="rounded-xl border border-[#47A3B8]/30 bg-[#47A3B8]/10 p-4">
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center rounded-md border border-[#47A3B8]/30 bg-white/80 px-2.5 py-0.5 text-xs font-semibold text-[#163063]">
                          {step.advisoryTip.badge}
                        </span>
                      </div>
                      <p className="text-sm leading-[1.65] text-[#163063]/85">
                        {step.advisoryTip.text}
                      </p>
                    </div>
                  </div>

                  {step.extraNote && (
                    <div className="mt-4 rounded-xl border border-[#E2ECF5] bg-[#F2F8FC]/40 p-4 text-sm leading-[1.65] text-[#475569]">
                      <strong className="ml-1 font-semibold text-[#163063]">
                        {step.extraNote.label}:
                      </strong>
                      <span>{step.extraNote.text}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <Separator className="bg-[#E2ECF5]" />

        {/* SECTION 3: Downloadable Ready-to-Use Templates (min-h-12 rows, LTR extensions & counters) */}
        <section aria-labelledby="templates-heading">
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div className="text-right">
              <h3
                id="templates-heading"
                className="flex items-center gap-2 text-lg font-semibold text-[#1E293B] md:text-xl"
              >
                <FileText className="size-5 text-[#2360A5]" />
                <span>النماذج والمستندات الجاهزة للتحميل</span>
              </h3>
              <p className="mt-1 text-[15px] font-normal leading-[1.65] text-[#475569]">
                نماذج مطابقة لمعايير الحوكمة والاشتراطات الرسمية للمركز الوطني
                لتنمية القطاع غير الربحي
              </p>
            </div>
            <Badge
              variant="secondary"
              className="w-fit border border-[#3488C4]/20 bg-[#F2F8FC] px-3 py-1 text-xs font-semibold text-[#2360A5]"
            >
              صيغ معتمدة قابلة للتعديل
            </Badge>
          </div>

          <div className="space-y-3">
            {procedure.templates.map((tmpl) => {
              const isExcel = tmpl.fileType === "XLSX";
              const isDownloaded = downloadedId === tmpl.id;
              const count = downloadCounts[tmpl.id];
              const fileExtension = `.${tmpl.fileType}`;

              return (
                <div
                  key={tmpl.id}
                  className="flex min-h-12 flex-col justify-between gap-4 rounded-2xl border border-[#E2ECF5] bg-white p-5 transition-all hover:border-[#3488C4] md:flex-row md:items-center"
                >
                  <div className="flex items-start gap-4 text-right">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[#E2ECF5] bg-[#F2F8FC]">
                      {isExcel ? (
                        <FileSpreadsheet className="size-5 text-[#47A3B8]" />
                      ) : (
                        <FileText className="size-5 text-[#2360A5]" />
                      )}
                    </div>
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-base font-semibold text-[#1E293B]">
                          {tmpl.title}
                        </h4>
                        <Badge
                          variant="secondary"
                          className="border border-[#3488C4]/20 bg-[#F2F8FC] px-2 py-0.5 font-mono text-xs font-semibold text-[#2360A5]"
                        >
                          <span
                            dir="ltr"
                            className="inline-block whitespace-nowrap"
                          >
                            {fileExtension}
                          </span>
                        </Badge>
                        {count !== undefined && count > 0 && (
                          <span className="text-xs font-medium text-[#475569]">
                            <span
                              dir="ltr"
                              className="inline-block whitespace-nowrap font-mono font-semibold text-[#163063] tabular-nums"
                            >
                              {count}
                            </span>{" "}
                            تحميل
                          </span>
                        )}
                      </div>
                      <p className="text-sm leading-[1.65] text-[#475569]">
                        {tmpl.description}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0">
                    <Button
                      type="button"
                      size="lg"
                      onClick={() =>
                        handleDownload(
                          tmpl.id,
                          tmpl.downloadFileName,
                          tmpl.title,
                          tmpl.description
                        )
                      }
                      className={cn(
                        "min-h-12 w-full justify-center gap-2 px-5 font-semibold md:w-auto",
                        isDownloaded
                          ? "bg-emerald-600 text-white hover:bg-emerald-700"
                          : "border border-[#CBD5E1] bg-white text-[#163063] hover:border-[#163063] hover:bg-[#163063] hover:text-white"
                      )}
                    >
                      {isDownloaded ? (
                        <>
                          <CheckCircle2 className="size-4" />
                          <span>تم بدء التحميل</span>
                        </>
                      ) : (
                        <>
                          <Download className="size-4" />
                          <span>تحميل النموذج</span>
                          <span
                            dir="ltr"
                            className="inline-block whitespace-nowrap font-mono text-xs"
                          >
                            {fileExtension}
                          </span>
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 4: Soft Bottom CTA Card */}
        <section
          className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#E2ECF5] bg-[#F2F8FC]/60 p-6 md:flex-row md:items-center md:p-8"
          data-purpose="bottom-cta-banner"
        >
          <div className="space-y-2 text-right">
            <Badge
              variant="secondary"
              className="gap-1.5 border border-[#3488C4]/20 bg-[#F2F8FC] px-3 py-1 text-xs font-semibold text-[#2360A5]"
            >
              <span className="size-1.5 rounded-full bg-[#47A3B8]" />
              إشراف وتنفيذ استشاري مباشر لجمعيتك
            </Badge>
            <h3 className="text-lg font-semibold text-[#1E293B] md:text-xl">
              تحتاج فريق رواسي العمر لتنفيذ هذا الإجراء لجمعيتك بالكامل؟
            </h3>
            <p className="max-w-2xl text-[15px] font-normal leading-[1.65] text-[#475569]">
              خبراؤنا يتولون التجهيز النظامي، إعداد المحاضر، والتنسيق والرفع
              المعتمد لضمان الامتثال التام مع المركز الوطني وتجنب أي ملاحظات
              رقابية.
            </p>
          </div>

          <div className="w-full shrink-0 md:w-auto">
            <Button
              asChild
              size="xl"
              className="w-full bg-[#163063] text-white hover:bg-[#2360A5] md:w-auto"
            >
              <Link href={`/start-project?procedure=${procedure.slug}`}>
                <span>ابدأ مشروعك</span>
                <ArrowLeft className="size-4" />
              </Link>
            </Button>
          </div>
        </section>
      </div>
    </article>
  );
}
