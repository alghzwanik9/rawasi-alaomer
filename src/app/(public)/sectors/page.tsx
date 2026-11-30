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
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { OFFICIAL_SERVICES } from "@/data/siteContent";
import { StrategicPartnershipBanner } from "@/components/public/StrategicPartnershipBanner";

export const metadata: Metadata = {
  title: "خدماتنا الست المعتمدة | المنظومة الاستشارية والتنفيذية - رواسي العمر",
  description:
    "استعرض الخدمات الست الرسمية لشركة رواسي العمر: إعداد وتصميم المشاريع، إعداد الدراسات والميزانيات، إدارة فرص التوثيق، المتابعة والتقييم (M&E)، إغلاق المشاريع والتوثيق، وخدمات متخصصة للجمعيات.",
};

function getServiceIcon(slug: string) {
  switch (slug) {
    case "project-design":
      return <FileSpreadsheet className="w-7 h-7 text-[#163063]" />;
    case "studies-budgets":
      return <Calculator className="w-7 h-7 text-[#2360A5]" />;
    case "documentation-opportunities":
      return <FolderCheck className="w-7 h-7 text-[#3488C4]" />;
    case "monitoring-evaluation":
      return <Activity className="w-7 h-7 text-[#2360A5]" />;
    case "project-closure":
      return <CheckCircle2 className="w-7 h-7 text-[#47A3B8]" />;
    case "association-services":
      return <HeartHandshake className="w-7 h-7 text-[#163063]" />;
    default:
      return <Layers className="w-7 h-7 text-[#163063]" />;
  }
}

export default function SectorsOverviewPage() {
  return (
    <div className="w-full bg-white font-arabic">
      {/* Hero Section */}
      <section className="hero-pattern border-b border-[#E2ECF5] py-16 lg:py-22">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#E2ECF5] shadow-2xs mb-6">
            <Layers className="w-4 h-4 text-[#2360A5]" />
            <span className="text-xs font-bold text-[#163063]">
              المنظومة التنفيذية والاستشارية المعتمدة
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#163063] mb-4 tracking-tight">
            خدماتنا الست المعتمدة
          </h1>
          <p className="max-w-3xl mx-auto text-base sm:text-lg text-[#526071] leading-relaxed">
            منظومة خدمات مهنية موثقة من واقع الدليل الرسمي لشركة رواسي العمر،
            تغطي دورة حياة المشاريع كاملة من بلورة الفكرة وبناء الميزانيات حتى
            المتابعة الميدانية والإغلاق المعتمد وقياس الأثر المستدام.
          </p>
        </div>
      </section>

      {/* Strategic Partnership Trust Ribbon */}
      <StrategicPartnershipBanner variant="compact" />

      {/* Services Cards List */}
      <section className="py-16 lg:py-24 bg-[#F2F8FC]/60">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {OFFICIAL_SERVICES.map((sector) => (
            <div
              key={sector.slug}
              id={sector.slug}
              className="rounded-[2rem] p-2 bg-gradient-to-b from-[#E2ECF5] via-white to-[#E2ECF5]/70 border border-[#E2ECF5] hover:border-[#3488C4]/60 hover:shadow-[0_12px_36px_rgba(22,48,99,0.08)] transition-all duration-300 group"
            >
              <div className="rounded-[calc(2rem-0.5rem)] bg-white p-6 sm:p-8 lg:p-10 border border-[#E2ECF5]/40 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-right">
                <div className="lg:col-span-8 space-y-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="w-14 h-14 rounded-2xl bg-[#F2F8FC] border border-[#E2ECF5] flex items-center justify-center shrink-0 group-hover:bg-[#163063] group-hover:text-white transition-all duration-200">
                      {getServiceIcon(sector.slug)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className="text-xs font-bold px-2 py-0.5 rounded bg-[#F2F8FC] border border-[#E2ECF5]"
                          style={{ color: sector.accentColor }}
                        >
                          الخدمة {sector.number}
                        </span>
                        <span className="text-xs font-bold text-[#47A3B8]">
                          {sector.badgeText}
                        </span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-[#163063] mt-1 group-hover:text-[#2360A5] transition-colors">
                        {sector.title}
                      </h2>
                      {sector.enTitle && (
                        <p className="text-xs text-[#2360A5] font-semibold mt-0.5 font-sans tracking-wide" dir="ltr">
                          {sector.enTitle}
                        </p>
                      )}
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-[#526071] leading-relaxed font-normal">
                    {sector.fullDescription}
                  </p>

                  {/* Scope Preview */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {sector.scope.slice(0, 4).map((item) => (
                      <div key={item} className="flex items-start gap-2 text-xs sm:text-sm">
                        <CheckCircle2 className="w-4 h-4 text-[#47A3B8] shrink-0 mt-0.5" />
                        <span className="text-[#0E1D2B] font-medium">{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {sector.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-semibold bg-[#F2F8FC] text-[#163063] px-3 py-1 rounded-lg border border-[#E2ECF5]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Box on Left */}
                <div className="lg:col-span-4 bg-[#F2F8FC] rounded-2xl p-6 border border-[#E2ECF5] flex flex-col justify-between gap-5">
                  <div>
                    <span className="text-xs font-bold text-[#2360A5] block mb-1.5">
                      التزام مستوى الخدمة (SLA)
                    </span>
                    <p className="text-sm font-bold text-[#163063] leading-relaxed">
                      {sector.slaHighlight}
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-2">
                    {/* Direct 1-Click CTA with Button-in-Button */}
                    <Link
                      href={`/start-project?service=${sector.slug}`}
                      className="w-full inline-flex items-center justify-between py-2.5 px-4 rounded-xl bg-[#163063] hover:bg-[#2360A5] text-white text-xs sm:text-sm font-bold shadow-sm transition-all group/btn"
                    >
                      <span>اطلب هذه الخدمة الآن</span>
                      <span className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center transition-transform group-hover/btn:-translate-x-1 shrink-0">
                        <ArrowLeft className="w-4 h-4 text-white" />
                      </span>
                    </Link>

                    <Link
                      href={`/sectors/${sector.slug}`}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-[#E2ECF5]/60 border border-[#E2ECF5] text-[#2360A5] text-xs font-bold transition-all"
                    >
                      <span>استعراض مخرجات ونطاق الخدمة</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
