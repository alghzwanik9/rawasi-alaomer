import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import {
  FileSpreadsheet,
  Calculator,
  FolderCheck,
  Activity,
  CheckCircle2,
  HeartHandshake,
  Layers,
  ArrowLeft,
} from "lucide-react";
import { OFFICIAL_SERVICES } from "@/data/siteContent";
import { StrategicPartnershipBanner } from "@/components/public/StrategicPartnershipBanner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "خدماتنا الست المعتمدة | المنظومة الاستشارية والتنفيذية - رواسي العمر",
  description:
    "استعرض الخدمات الست الرسمية لشركة رواسي العمر: إعداد وتصميم المشاريع، إعداد الدراسات والميزانيات، إدارة فرص التوثيق، المتابعة والتقييم (M&E)، إغلاق المشاريع والتوثيق، وخدمات متخصصة للجمعيات.",
};

function getServiceIcon(slug: string) {
  const iconClass = "size-5 text-[#2360A5]";
  switch (slug) {
    case "project-design":
      return <FileSpreadsheet className={iconClass} />;
    case "studies-budgets":
      return <Calculator className={iconClass} />;
    case "documentation-opportunities":
      return <FolderCheck className={iconClass} />;
    case "monitoring-evaluation":
      return <Activity className={iconClass} />;
    case "project-closure":
      return <CheckCircle2 className={iconClass} />;
    case "association-services":
      return <HeartHandshake className={iconClass} />;
    default:
      return <Layers className={iconClass} />;
  }
}

export default function SectorsOverviewPage() {
  return (
    <div dir="rtl" className="w-full bg-white">
      {/* Hero Section */}
      <section className="w-full scroll-mt-24 border-b border-[#E2ECF5] bg-[#F2F8FC]/60 py-12 sm:py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <Badge
            variant="secondary"
            className="mb-4 gap-2 border border-[#3488C4]/20 bg-white px-3.5 py-1 text-xs font-semibold text-[#2360A5] md:mb-6"
          >
            <Layers className="size-3.5 text-[#2360A5]" />
            المنظومة التنفيذية والاستشارية المعتمدة
          </Badge>

          <h1 className="mx-auto max-w-3xl text-3xl font-bold leading-[1.25] tracking-tight text-[#163063] md:text-[42px]">
            خدماتنا الست المعتمدة
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-[15px] font-normal leading-[1.65] text-[#475569] md:mt-4 md:text-base">
            منظومة خدمات مهنية موثقة من واقع الدليل الرسمي لشركة رواسي العمر،
            تغطي دورة حياة المشاريع كاملة من بلورة الفكرة وبناء الميزانيات حتى
            المتابعة الميدانية والإغلاق المعتمد وقياس الأثر المستدام.
          </p>
        </div>
      </section>

      {/* Services List — Prioritized Immediately Above the Fold */}
      <section className="w-full scroll-mt-24 bg-[#F2F8FC]/40 py-12 sm:py-16 md:py-20">
        <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 md:space-y-8 lg:px-8">
          {OFFICIAL_SERVICES.map((sector) => (
            <article
              key={sector.slug}
              id={sector.slug}
              className="scroll-mt-24 overflow-hidden rounded-2xl border border-[#E2ECF5] bg-white transition-all duration-200 hover:border-[#3488C4]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Details Column */}
                <div className="space-y-5 p-6 text-right md:p-8 lg:col-span-8">
                  <div className="flex flex-wrap items-start gap-4">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[#E2ECF5] bg-[#F2F8FC]">
                      {getServiceIcon(sector.slug)}
                    </div>
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge
                          variant="secondary"
                          className="border border-[#3488C4]/20 bg-[#F2F8FC] px-2.5 py-0.5 text-xs font-semibold text-[#2360A5]"
                        >
                          <span>الخدمة</span>{" "}
                          <span
                            dir="ltr"
                            className="inline-block whitespace-nowrap font-mono"
                          >
                            {sector.number}
                          </span>
                        </Badge>
                        <span className="text-xs font-medium text-[#475569]">
                          {sector.badgeText}
                        </span>
                      </div>
                      <h2 className="text-2xl font-bold leading-snug text-[#163063] md:text-3xl">
                        {sector.title}
                      </h2>
                      {sector.enTitle && (
                        <p
                          dir="ltr"
                          className="text-right font-sans text-xs font-medium text-[#475569]/80"
                        >
                          {sector.enTitle}
                        </p>
                      )}
                    </div>
                  </div>

                  <p className="text-[15px] font-normal leading-[1.65] text-[#475569] md:text-base">
                    {sector.fullDescription}
                  </p>

                  {/* Scope Preview */}
                  <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
                    {sector.scope.slice(0, 4).map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2.5 text-[15px] leading-[1.65] text-[#475569]"
                      >
                        <CheckCircle2 className="mt-1 size-4 shrink-0 text-[#47A3B8]" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  <Separator className="bg-[#E2ECF5]" />

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {sector.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="rounded-md border border-[#3488C4]/20 bg-[#F2F8FC] px-2.5 py-0.5 text-xs font-medium text-[#2360A5]"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Action Box Column */}
                <div className="flex flex-col justify-between gap-6 border-t border-[#E2ECF5] bg-[#F2F8FC]/60 p-6 text-right md:p-8 lg:col-span-4 lg:border-s lg:border-t-0">
                  <div className="space-y-2">
                    <span className="block text-xs font-semibold text-[#2360A5]">
                      التزام مستوى الخدمة{" "}
                      <span dir="ltr" className="inline-block whitespace-nowrap">
                        (SLA)
                      </span>
                    </span>
                    <h3 className="text-lg font-semibold text-[#1E293B] md:text-xl">
                      {sector.slaHighlight}
                    </h3>
                  </div>

                  <div className="flex flex-col gap-3">
                    <Button
                      asChild
                      size="lg"
                      className="w-full justify-center gap-2 bg-[#163063] text-white hover:bg-[#2360A5]"
                    >
                      <Link href={`/start-project?service=${sector.slug}`}>
                        <span>اطلب هذه الخدمة</span>
                        <ArrowLeft className="size-4" />
                      </Link>
                    </Button>

                    <Button
                      asChild
                      variant="outline"
                      size="lg"
                      className="w-full justify-center border-[#CBD5E1] bg-white text-[#163063] hover:bg-[#F2F8FC]"
                    >
                      <Link href={`/sectors/${sector.slug}`}>
                        مخرجات ونطاق الخدمة
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Strategic Partnership Trust Ribbon */}
      <StrategicPartnershipBanner
        variant="compact"
        className="border-t border-[#E2ECF5]"
      />
    </div>
  );
}
