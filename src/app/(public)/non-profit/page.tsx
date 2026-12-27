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
import {
  CORE_PILLARS,
  EXECUTION_STEPS,
  ROLE_COMPARISON,
} from "@/data/siteContent";

export const metadata: Metadata = {
  title: "القطاع غير الربحي | التكامل مع حاضنة الجمعيات - رواسي العمر",
  description:
    "رواسي العمر — الشريك الاستراتيجي والتنفيذي والتقني بالتكامل مع حاضنة الجمعيات: تنفيذ الحلول التقنية، دعم وتنفيذ المشاريع، التطوير وبناء المعززات المستقبلية، والتمكين التقني والتشغيلي.",
};

function getPillarIcon(slug: string) {
  const iconClass = "size-5 text-[#2360A5]";
  switch (slug) {
    case "tech-solutions":
      return <Cpu className={iconClass} />;
    case "project-execution":
      return <Layers className={iconClass} />;
    case "future-enablers":
      return <Sparkles className={iconClass} />;
    case "technical-enablement":
      return <HeartHandshake className={iconClass} />;
    default:
      return <Layers className={iconClass} />;
  }
}

export default function NonProfitPortalPage() {
  return (
    <div dir="rtl" className="w-full bg-white text-[#163063]">
      {/* Hero */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#47A3B8] sm:text-sm">
            الشريك الاستراتيجي والتنفيذي والتقني — القطاع غير الربحي
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight text-[#163063] md:text-5xl">
            تكامل استراتيجي وتنفيذي مع{" "}
            <span className="text-[#47A3B8]">حاضنة الجمعيات.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-[1.65] text-[#475569]">
            تختص حاضنة الجمعيات بالتأسيس والتأهيل وبناء الأساس وصياغة الاحتياج،
            بينما نعمل في رواسي العمر كشريك استراتيجي وتنفيذي وتقني يقود تنفيذ
            الحلول التقنية، ودعم وتنفيذ المشاريع، والتطوير وبناء المعززات
            المستقبلية، والتمكين التقني والتشغيلي.
          </p>

          <div className="mt-8">
            <Link
              href="/start-project?entity=charity&service=technical-enablement"
              className="inline-flex items-center gap-2.5 rounded-xl bg-[#163063] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#2360A5]"
            >
              <span>حدثنا عن مشروعك</span>
              <ArrowLeft className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2-Column Role Comparison */}
      <section className="border-y border-[#E2ECF5] bg-[#F2F8FC] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E2ECF5] bg-white px-4 py-1.5 text-sm text-[#163063]">
              <span className="size-1.5 shrink-0 rounded-full bg-[#47A3B8]" />
              <span>وضوح الأدوار وتكامل المسار</span>
            </div>

            <h2 className="mt-5 text-2xl font-bold text-[#163063] md:text-3xl">
              دوران متكاملان.{" "}
              <span className="text-[#47A3B8]">أثر واحد مستدام.</span>
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Right Card (Subtle White): حاضنة الجمعيات */}
            <article className="flex flex-col justify-between rounded-2xl border border-[#E2ECF5] bg-white p-6 md:p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center rounded-full border border-[#E2ECF5] bg-[#F2F8FC] px-3.5 py-1 text-xs font-semibold text-[#163063]">
                    {ROLE_COMPARISON.incubator.badge}
                  </span>
                  <span
                    dir="ltr"
                    className="inline-block whitespace-nowrap font-mono text-xs font-semibold text-[#475569]"
                  >
                    01
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-bold text-[#163063]">
                  {ROLE_COMPARISON.incubator.party}
                </h3>
                <p className="mt-2 text-sm font-medium text-[#475569]">
                  {ROLE_COMPARISON.incubator.summary}
                </p>

                <ul className="mt-6 space-y-3 border-t border-[#E2ECF5] pt-6 text-sm leading-relaxed text-[#475569] md:text-base">
                  {ROLE_COMPARISON.incubator.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#CBD5E1]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            {/* Left Card (Highlighted Top Stripe): رواسي العمر */}
            <article className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#3488C4]/40 bg-white p-6 md:p-8">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-l from-[#163063] via-[#2360A5] to-[#47A3B8]"
              />

              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#47A3B8]/15 px-3.5 py-1 text-xs font-semibold text-[#163063]">
                    <span className="size-1.5 rounded-full bg-[#47A3B8]" />
                    <span>{ROLE_COMPARISON.rawasi.badge}</span>
                  </span>
                  <span
                    dir="ltr"
                    className="inline-block whitespace-nowrap font-mono text-xs font-semibold text-[#47A3B8]"
                  >
                    02
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-bold text-[#163063]">
                  {ROLE_COMPARISON.rawasi.party}
                </h3>
                <p className="mt-2 text-sm font-medium text-[#475569]">
                  {ROLE_COMPARISON.rawasi.summary}
                </p>

                <ul className="mt-6 space-y-3 border-t border-[#E2ECF5] pt-6 text-sm leading-relaxed text-[#1E293B] md:text-base">
                  {ROLE_COMPARISON.rawasi.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-1 size-4 shrink-0 text-[#47A3B8]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 4 Core Pillars Grid */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-xs font-semibold text-[#47A3B8]">
              ركائز التمكين والتنفيذ
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[#163063] md:text-3xl">
              كيف نمكّن الجمعيات والمؤسسات{" "}
              <span className="text-[#47A3B8]">والأوقاف.</span>
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {CORE_PILLARS.map((pillar) => (
              <Link
                key={pillar.slug}
                href={`/sectors/${pillar.slug}`}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2ECF5] bg-white p-6 transition-colors hover:border-[#3488C4] md:p-8"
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

                  <h3 className="mt-5 text-xl font-bold text-[#163063] transition-colors group-hover:text-[#2360A5]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#475569]">
                    {pillar.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5 Execution Steps */}
      <section className="border-t border-[#E2ECF5] bg-[#F2F8FC] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#163063] md:text-3xl">
            رحلة التنفيذ من{" "}
            <span className="text-[#47A3B8]">الاحتياج المؤهل إلى الأثر.</span>
          </h2>

          <div className="relative mt-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[10%] right-[10%] top-5 hidden h-px bg-[#CBD5E1] md:block"
            />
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
                    <p className="mt-1 text-xs leading-relaxed text-[#475569] sm:text-sm">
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
              href="/start-project?entity=charity&service=technical-enablement"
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
