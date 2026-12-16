import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Cpu,
  HeartHandshake,
  Layers,
  Sparkles,
} from "lucide-react";
import { CORE_PILLARS, EXECUTION_STEPS } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "ركائز التنفيذ والتمكين | رواسي العمر",
  description:
    "ركائز التنفيذ الأربع في رواسي العمر: تنفيذ الحلول التقنية والتحول الرقمي، دعم وتنفيذ المشاريع والمبادرات، التطوير وبناء المعززات المستقبلية، والتمكين التقني والتشغيلي للجمعيات.",
};

function getPillarIcon(slug: string) {
  const iconClass = "size-5 text-[#2360A5]";
  switch (slug) {
    case "digital-transformation":
      return <Cpu className={iconClass} />;
    case "project-execution":
      return <Layers className={iconClass} />;
    case "future-enablers":
      return <Sparkles className={iconClass} />;
    case "association-enablement":
      return <HeartHandshake className={iconClass} />;
    default:
      return <Layers className={iconClass} />;
  }
}

export default function SectorsOverviewPage() {
  return (
    <div dir="rtl" className="w-full bg-white text-[#163063]">
      {/* Header */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#47A3B8] sm:text-sm">
            الشريك الاستراتيجي والتنفيذي
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-tight text-[#163063] md:text-5xl">
            أربع ركائز. أثر <span className="text-[#47A3B8]">مستدام.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-[1.65] text-[#475569]">
            نقود تنفيذ الحلول التقنية ودعم وتنفيذ المشاريع والمبادرات، ونبتكر
            المعززات المستقبلية التي تمكّن الجهات والجمعيات من تحويل خططها إلى
            نتائج ملموسة ومستدامة.
          </p>
        </div>
      </section>

      {/* 4 Core Pillars 2x2 Grid */}
      <section className="border-t border-[#E2ECF5] bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {CORE_PILLARS.map((pillar) => (
              <article
                key={pillar.slug}
                className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2ECF5] bg-white p-6 transition-colors hover:border-[#3488C4] md:p-8"
              >
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1 ${pillar.stripeClass}`}
                />

                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex size-11 items-center justify-center rounded-xl border border-[#E2ECF5] bg-[#F2F8FC]">
                      {getPillarIcon(pillar.slug)}
                    </div>
                    <span
                      dir="ltr"
                      className="inline-block whitespace-nowrap font-mono text-sm font-semibold text-[#47A3B8]"
                    >
                      {pillar.number}
                    </span>
                  </div>

                  <h2 className="mt-5 text-2xl font-bold text-[#163063]">
                    {pillar.title}
                  </h2>

                  <p className="mt-3 text-base leading-relaxed text-[#526071]">
                    {pillar.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-[#E2ECF5] pt-6 text-sm leading-relaxed text-[#475569]">
                    {pillar.scope.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#47A3B8]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2ECF5] pt-5">
                  <Link
                    href={`/sectors/${pillar.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2360A5] transition-colors hover:text-[#163063]"
                  >
                    <span>تفاصيل الركيزة والمخرجات</span>
                    <ArrowLeft className="size-4" />
                  </Link>

                  <Link
                    href={`/start-project?service=${pillar.slug}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#163063] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#2360A5]"
                  >
                    <span>ابدأ مشروعك</span>
                    <ArrowLeft className="size-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5-Step Connected Execution Timeline */}
      <section className="border-t border-[#E2ECF5] bg-[#F2F8FC] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-xs font-semibold text-[#47A3B8]">
              منهجية العمل والتنفيذ
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[#163063] md:text-3xl">
              جهة واحدة… مسار <span className="text-[#47A3B8]">واضح.</span>
            </h2>
          </div>

          <div className="relative mt-12">
            {/* Desktop horizontal connector line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[10%] right-[10%] top-5 hidden h-px bg-[#CBD5E1] md:block"
            />
            {/* Mobile vertical connector line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-6 right-5 top-5 w-px bg-[#CBD5E1] md:hidden"
            />

            <ol className="relative grid grid-cols-1 gap-8 md:grid-cols-5 md:gap-4">
              {EXECUTION_STEPS.map((step) => (
                <li
                  key={step.index}
                  className="relative flex items-start gap-4 md:flex-col md:items-center md:gap-0 md:text-center"
                >
                  <span
                    dir="ltr"
                    className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#2360A5]/35 bg-white font-mono text-sm font-bold text-[#163063] ring-4 ring-[#F2F8FC]"
                  >
                    {step.index}
                  </span>
                  <div className="pt-1 md:mt-4 md:pt-0">
                    <h3 className="text-base font-bold leading-snug text-[#163063]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#526071] sm:text-sm">
                      {step.subtitle}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Navy CTA */}
      <section className="bg-[#163063] py-20 text-center md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            حدثنا عن <span className="text-[#47A3B8]">مشروعك.</span>
          </h2>
          <div className="mt-8">
            <Link
              href="/start-project"
              className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 font-bold text-[#163063] transition-colors hover:bg-[#F2F8FC]"
            >
              تواصل معنا
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
