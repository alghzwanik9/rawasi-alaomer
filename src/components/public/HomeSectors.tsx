import React from "react";
import Link from "next/link";
import {
  FileSpreadsheet,
  Calculator,
  FolderCheck,
  Activity,
  CheckCircle2,
  HeartHandshake,
  ArrowLeft,
  Layers,
} from "lucide-react";
import { OFFICIAL_SERVICES } from "@/data/siteContent";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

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

export function HomeSectors() {
  return (
    <section
      id="sectors"
      dir="rtl"
      className="w-full scroll-mt-24 border-y border-[#E2ECF5] bg-[#F2F8FC]/60 py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl text-right">
            <Badge
              variant="secondary"
              className="border border-[#3488C4]/20 bg-[#F2F8FC] px-3 py-1 text-xs font-semibold text-[#2360A5]"
            >
              منظومة الخدمات الرسمية المعتمدة
            </Badge>
            <h2 className="mt-3 text-2xl font-bold leading-snug text-[#163063] md:text-3xl">
              خدماتنا الست الأساسية
            </h2>
            <p className="mt-3 text-[15px] font-normal leading-[1.65] text-[#475569] md:text-base">
              حلول استشارية وتنفيذية متكاملة تغطي دورة حياة المشاريع والتطوير
              المؤسسي وفق اشتراطات الجهات المانحة والمشرفة بالمملكة.
            </p>
          </div>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="w-fit border-[#CBD5E1] bg-white text-[#163063] hover:bg-[#F2F8FC]"
          >
            <Link href="/sectors">
              <span>كافة تفاصيل الخدمات</span>
              <ArrowLeft className="size-4" />
            </Link>
          </Button>
        </div>

        {/* Clean 6-Card Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {OFFICIAL_SERVICES.map((srv) => (
            <article
              key={srv.slug}
              className="flex h-full flex-col justify-between rounded-2xl border border-[#E2ECF5] bg-white p-6 text-right transition-all duration-200 hover:border-[#3488C4] md:p-8"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex size-10 items-center justify-center rounded-xl border border-[#E2ECF5] bg-[#F2F8FC]">
                    {getServiceIcon(srv.slug)}
                  </div>
                  <span
                    dir="ltr"
                    className="inline-block whitespace-nowrap font-mono text-xs font-semibold text-[#475569] tabular-nums"
                  >
                    {srv.number}
                  </span>
                </div>

                <div className="mt-5 space-y-1">
                  <h3 className="text-lg font-semibold text-[#1E293B] md:text-xl">
                    {srv.title}
                  </h3>
                  {srv.enTitle && (
                    <p
                      dir="ltr"
                      className="text-right font-sans text-xs font-medium text-[#475569]/80"
                    >
                      {srv.enTitle}
                    </p>
                  )}
                </div>

                <p className="mt-3 text-[15px] font-normal leading-[1.65] text-[#475569] md:text-base">
                  {srv.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {srv.tags.slice(0, 3).map((tag) => (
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

              <div className="mt-6">
                <Separator className="mb-4 bg-[#E2ECF5]" />
                <div className="flex items-center justify-between gap-2">
                  <Button
                    asChild
                    size="sm"
                    className="bg-[#163063] font-semibold text-white hover:bg-[#2360A5]"
                  >
                    <Link href={`/start-project?service=${srv.slug}`}>
                      <span>اطلب الخدمة</span>
                      <ArrowLeft className="size-3.5" />
                    </Link>
                  </Button>

                  <Button
                    asChild
                    variant="ghost"
                    size="sm"
                    className="text-[#475569] hover:bg-[#F2F8FC] hover:text-[#163063]"
                  >
                    <Link href={`/sectors/${srv.slug}`}>التفاصيل والمخرجات</Link>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HomeSectors;
