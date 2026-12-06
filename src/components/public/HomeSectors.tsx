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

function getServiceIcon(slug: string) {
  const iconClass = "size-5 text-[#2360A5] transition-colors group-hover:text-[#163063]";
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
      className="w-full scroll-mt-24 border-y border-[#E2ECF5] bg-[#F2F8FC]/60 py-12 sm:py-16 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8 flex flex-col justify-between gap-5 md:mb-12 md:flex-row md:items-end">
          <div className="max-w-2xl text-right">
            <Badge
              variant="secondary"
              className="border border-[#3488C4]/20 bg-white px-3 py-1 text-xs font-semibold text-[#2360A5]"
            >
              منظومة الخدمات الرسمية المعتمدة
            </Badge>
            <h2 className="mt-3 text-2xl font-bold leading-snug text-[#163063] md:text-3xl">
              خدماتنا الست الأساسية
            </h2>
            <p className="mt-2.5 text-[15px] font-normal leading-[1.65] text-[#475569] md:mt-3 md:text-base">
              حلول استشارية وتنفيذية متكاملة تغطي دورة حياة المشاريع والتطوير
              المؤسسي وفق اشتراطات الجهات المانحة والمشرفة بالمملكة.
            </p>
          </div>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="w-fit border-[#CBD5E1] bg-white text-[#163063] hover:border-[#3488C4] hover:bg-[#F2F8FC]"
          >
            <Link href="/sectors">
              <span>كافة تفاصيل الخدمات</span>
              <ArrowLeft className="size-4" />
            </Link>
          </Button>
        </div>

        {/* Calm Executive 6-Card Grid */}
        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {OFFICIAL_SERVICES.map((srv) => (
            <Link
              key={srv.slug}
              href={`/sectors/${srv.slug}`}
              className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#E2ECF5] bg-white p-5 text-right transition-all duration-200 hover:border-[#3488C4] hover:shadow-[0_8px_24px_rgba(22,48,99,0.06)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4] md:p-8"
            >
              {/* Subtle Top Architectural Accent Hairline on Hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-l from-[#163063] via-[#3488C4] to-[#47A3B8] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
              />

              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex size-10 items-center justify-center rounded-xl border border-[#E2ECF5] bg-[#F2F8FC] transition-colors duration-200 group-hover:border-[#3488C4]/30 group-hover:bg-[#E2ECF5]/60">
                    {getServiceIcon(srv.slug)}
                  </div>
                  <span
                    dir="ltr"
                    className="inline-block whitespace-nowrap font-mono text-xs font-semibold text-[#475569]/80 tabular-nums transition-colors duration-200 group-hover:text-[#2360A5]"
                  >
                    {srv.number}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold leading-snug text-[#163063] transition-colors duration-200 group-hover:text-[#2360A5] md:text-xl">
                  {srv.title}
                </h3>

                <p className="mt-2.5 line-clamp-3 text-[15px] font-normal leading-[1.65] text-[#475569]">
                  {srv.summary}
                </p>
              </div>

              <div className="mt-5 border-t border-[#E2ECF5] pt-4 md:mt-6">
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#2360A5] transition-colors duration-200 group-hover:text-[#163063]">
                  <span>استعراض التفاصيل والمخرجات</span>
                  <ArrowLeft className="size-4 transition-transform duration-200 group-hover:-translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HomeSectors;
