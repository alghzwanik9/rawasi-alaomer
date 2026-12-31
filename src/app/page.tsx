import React, { Suspense } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Cpu,
  HeartHandshake,
  Layers,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { PublicHeader } from "@/components/public/PublicHeader";
import { AnnouncementBar } from "@/components/public/AnnouncementBar";
import { ProjectsEnablersShowcase } from "@/components/public/ProjectsEnablersShowcase";
import { AIAssistantWidget } from "@/components/public/AIAssistantWidget";
import { LegalModals } from "@/components/public/LegalModals";
import {
  CORE_PILLARS,
  EXECUTION_STEPS,
  ROLE_COMPARISON,
} from "@/data/siteContent";
import { OFFICIAL_CONTACT } from "@/lib/constants";
import { getPublicShowcaseProjects } from "@/lib/publicProjects";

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

export default async function HomePage() {
  const showcaseProjects = await getPublicShowcaseProjects(6);

  return (
    <div dir="rtl" className="flex min-h-screen flex-col bg-white text-[#163063]">
      {/* 0. Active Announcement Bar (managed from Dashboard) */}
      <Suspense fallback={null}>
        <AnnouncementBar />
      </Suspense>

      {/* 1. Unified Public Header */}
      <PublicHeader />

      <main className="flex-1">
        {/* Section 1 — Architectural Hero */}
        <section className="bg-gradient-to-b from-white via-[#FCFDFE] to-[#F4F9FD]">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 pt-10 pb-6 sm:px-6 md:gap-12 md:pt-20 md:pb-14 lg:grid-cols-12 lg:gap-14 lg:px-8">
            <div className="text-right lg:col-span-6">
              <p className="text-xs font-semibold text-[#47A3B8] sm:text-sm">
                الشريك الاستراتيجي والتنفيذي والتقني
              </p>

              <h1 className="mt-4 text-4xl font-bold leading-tight text-[#163063] md:text-5xl">
                نحوّل المشاريع إلى{" "}
                <span className="text-[#47A3B8]">أثر.</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-[1.65] text-[#475569]">
                نقود تنفيذ الحلول التقنية ودعم وتنفيذ المشاريع والمبادرات،
                ونبني المعززات المستقبلية التي تحوّل الخطط المؤسسية إلى أثر مستدام.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-5 md:mt-8">
                <Link
                  href="/start-project"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-[#163063] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#2360A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4] focus-visible:ring-offset-2"
                >
                  <span>حدثنا عن مشروعك</span>
                  <ArrowLeft className="size-4" />
                </Link>

                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-[#163063] transition-colors hover:text-[#2360A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4]"
                >
                  <span>تعرّف علينا</span>
                  <ArrowLeft className="size-4 text-[#47A3B8] transition-transform duration-200 group-hover:-translate-x-1" />
                </Link>
              </div>
            </div>

            <div className="flex justify-center lg:col-span-6 lg:justify-end">
              <div className="w-full max-w-[330px] sm:max-w-[420px] lg:max-w-[465px]">
                <svg
                  viewBox="0 0 460 460"
                  className="h-auto w-full"
                  role="img"
                  aria-label="العمارة المؤسسية المدمجة بشعار رواسي العمر القائم"
                >
                  <defs>
                    <radialGradient
                      id="rawasi-backdrop-halo"
                      cx="50%"
                      cy="50%"
                      r="50%"
                    >
                      <stop offset="0%" stopColor="#E6F2FC" stopOpacity="0.95" />
                      <stop offset="68%" stopColor="#EFF7FD" stopOpacity="0.65" />
                      <stop offset="88%" stopColor="#F5FAFE" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="#F4F9FD" stopOpacity="0" />
                    </radialGradient>

                    <linearGradient
                      id="rawasi-inner-disc"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#FFFFFF" />
                      <stop offset="100%" stopColor="#EBF5FC" />
                    </linearGradient>

                    <filter
                      id="rawasi-emblem-shadow"
                      x="-12%"
                      y="-10%"
                      width="124%"
                      height="128%"
                    >
                      <feDropShadow
                        dx="0"
                        dy="10"
                        stdDeviation="9"
                        floodColor="#163063"
                        floodOpacity="0.12"
                      />
                    </filter>

                    <clipPath id="rawasi-upright-pillars">
                      <path d="M106 320 L106 212 L159 190 L159 310 Q132.5 314.5 106 320 Z" />
                      <path d="M171 308 L171 155 L224 133 L224 304 Q197.5 305.5 171 308 Z" />
                      <path d="M236 304 L236 106 L289 84 L289 308 Q262.5 305.5 236 304 Z" />
                      <path d="M301 310 L301 177 L354 155 L354 320 Q327.5 314.5 301 310 Z" />
                    </clipPath>

                    <linearGradient
                      id="rawasi-hero-glaze"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.10" />
                      <stop offset="55%" stopColor="#3488C4" stopOpacity="0.04" />
                      <stop offset="100%" stopColor="#163063" stopOpacity="0.16" />
                    </linearGradient>

                    <linearGradient
                      id="rawasi-arc-gradient"
                      x1="94"
                      y1="342"
                      x2="366"
                      y2="342"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#163063" />
                      <stop offset="35%" stopColor="#2360A5" />
                      <stop offset="70%" stopColor="#3488C4" />
                      <stop offset="100%" stopColor="#47A3B8" />
                    </linearGradient>
                  </defs>

                  <circle cx="230" cy="230" r="228" fill="url(#rawasi-backdrop-halo)" />
                  <circle
                    cx="230"
                    cy="230"
                    r="196"
                    fill="url(#rawasi-inner-disc)"
                    stroke="#DCEAF6"
                    strokeWidth="1"
                  />
                  <circle
                    cx="230"
                    cy="230"
                    r="210"
                    fill="none"
                    stroke="#3488C4"
                    strokeOpacity="0.16"
                    strokeWidth="1"
                    strokeDasharray="3 7"
                  />

                  <g filter="url(#rawasi-emblem-shadow)">
                    <g clipPath="url(#rawasi-upright-pillars)">
                      <image
                        href="/images/hero-architecture.jpg"
                        x="94"
                        y="74"
                        width="272"
                        height="262"
                        preserveAspectRatio="xMidYMid slice"
                      />
                      <rect
                        x="94"
                        y="74"
                        width="272"
                        height="262"
                        fill="url(#rawasi-hero-glaze)"
                      />

                      <polygon
                        points="106,212 159,190 159,196.5 106,218.5"
                        fill="#163063"
                      />
                      <polygon
                        points="171,155 224,133 224,139.5 171,161.5"
                        fill="#2360A5"
                      />
                      <polygon
                        points="236,106 289,84 289,90.5 236,112.5"
                        fill="#3488C4"
                      />
                      <polygon
                        points="301,177 354,155 354,161.5 301,183.5"
                        fill="#47A3B8"
                      />
                    </g>

                    <path
                      d="M106 320 L106 212 L159 190 L159 310 Q132.5 314.5 106 320 Z"
                      fill="none"
                      stroke="#163063"
                      strokeOpacity="0.18"
                      strokeWidth="1"
                    />
                    <path
                      d="M171 308 L171 155 L224 133 L224 304 Q197.5 305.5 171 308 Z"
                      fill="none"
                      stroke="#2360A5"
                      strokeOpacity="0.2"
                      strokeWidth="1"
                    />
                    <path
                      d="M236 304 L236 106 L289 84 L289 308 Q262.5 305.5 236 304 Z"
                      fill="none"
                      stroke="#3488C4"
                      strokeOpacity="0.22"
                      strokeWidth="1"
                    />
                    <path
                      d="M301 310 L301 177 L354 155 L354 320 Q327.5 314.5 301 310 Z"
                      fill="none"
                      stroke="#47A3B8"
                      strokeOpacity="0.24"
                      strokeWidth="1"
                    />

                    <path
                      d="M94 342 Q 230 300 366 342"
                      fill="none"
                      stroke="url(#rawasi-arc-gradient)"
                      strokeWidth="7.5"
                      strokeLinecap="round"
                    />
                  </g>
                </svg>
              </div>
            </div>
          </div>

          {/* Subtle Curved Teal Wave Divider Transitioning Seamlessly to White */}
          <div aria-hidden="true" className="w-full overflow-hidden bg-white leading-none">
            <svg
              viewBox="0 0 1440 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-9 w-full sm:h-12 md:h-16"
              preserveAspectRatio="none"
            >
              <path
                d="M0 40C260 8 500 8 720 30C940 52 1180 52 1440 20L1440 0L0 0Z"
                fill="#F4F9FD"
              />
              <path
                d="M0 40C260 8 500 8 720 30C940 52 1180 52 1440 20"
                stroke="#47A3B8"
                strokeWidth="1.5"
                strokeOpacity="0.65"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>
        </section>

        {/* Section 2 — 4 Core Pillars Grid */}
        <section id="sectors" className="scroll-mt-24 bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-semibold text-[#47A3B8]">
                  ركائز التنفيذ والتمكين
                </p>
                <h2 className="mt-2 text-2xl font-bold text-[#163063] md:text-3xl">
                  أربع ركائز. أثر <span className="text-[#47A3B8]">مستدام.</span>
                </h2>
              </div>
              <Link
                href="/sectors"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#2360A5] transition-colors hover:text-[#163063]"
              >
                <span>استعراض تفاصيل الركائز</span>
                <ArrowLeft className="size-4 transition-transform duration-200 group-hover:-translate-x-1" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {CORE_PILLARS.map((pillar) => (
                <Link
                  key={pillar.slug}
                  href={`/sectors/${pillar.slug}`}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2ECF5] bg-white p-6 transition-colors hover:border-[#3488C4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4] focus-visible:ring-offset-2 md:p-8"
                >
                  <div
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-1 ${pillar.stripeClass}`}
                  />

                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex size-11 items-center justify-center rounded-xl border border-[#E2ECF5] bg-[#F2F8FC] transition-colors group-hover:border-[#3488C4]/30">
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

        {/* Section 3 — Strategic Integration & Role Clarity */}
        <section
          id="non-profit"
          className="scroll-mt-24 border-y border-[#E2ECF5] bg-[#F2F8FC] py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold text-[#47A3B8]">
                التكامل الاستراتيجي ووضوح الأدوار
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[#163063] md:text-3xl">
                تكامل واضح مع{" "}
                <span className="text-[#47A3B8]">حاضنة الجمعيات.</span>
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">
                منظومة متكاملة يبدأ فيها التأسيس وبناء الأساس في حاضنة الجمعيات،
                ويمتد التنفيذ التقني والمشاريع والمعززات المستقبلية عبر رواسي العمر.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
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

              {/* Left Card (Highlighted with #163063 / #47A3B8 top stripe): رواسي العمر */}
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

        {/* Section 4 — Projects & Enablers Showcase */}
        <ProjectsEnablersShowcase projects={showcaseProjects} />

        {/* Section 5 — 5-Step Connected Timeline */}
        <section className="border-t border-[#E2ECF5] bg-white py-20">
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
                      className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#2360A5]/35 bg-[#F2F8FC] font-mono text-sm font-bold text-[#163063] ring-4 ring-white"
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

        {/* Section 5 — Brand Philosophy & Deep Navy CTA */}
        <section className="border-t border-[#E2ECF5] bg-white py-20 text-center md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-[#163063] md:text-4xl">
              ما نبنيه يُفترض أن <span className="text-[#47A3B8]">يبقى.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-[1.65] text-[#475569] md:text-lg">
              الرواسي، أصل ثابت. والعمر هو المسافة التي يمتد فيها الأثر بعد
              التسليم.
            </p>
          </div>
        </section>

        <section className="bg-[#163063] py-20 text-center md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-white md:text-4xl">
              حدثنا عن <span className="text-[#47A3B8]">مشروعك.</span>
            </h2>
            <div className="mt-8">
              <Link
                href="/start-project"
                className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 font-bold text-[#163063] transition-colors hover:bg-[#F2F8FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#47A3B8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#163063]"
              >
                تواصل معنا
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Airy White Footer */}
      <footer className="border-t border-[#E2ECF5] bg-white pt-16 pb-24 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex justify-center">
            <BrandLogo className="h-10 w-auto" showSubtitle={false} />
          </div>

          <div className="grid grid-cols-1 gap-8 border-t border-[#E2ECF5] pt-10 text-sm sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-3">
              <h3 className="font-bold text-[#163063]">رواسي العمر</h3>
              <ul className="space-y-2.5 text-[#475569]">
                <li>
                  <Link href="/" className="transition-colors hover:text-[#163063]">
                    الرئيسية
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="transition-colors hover:text-[#163063]">
                    من نحن
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="transition-colors hover:text-[#163063]">
                    مشاريعنا
                  </Link>
                </li>
                <li>
                  <Link
                    href="/start-project"
                    className="transition-colors hover:text-[#163063]"
                  >
                    تواصل معنا
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-[#163063]">ركائز التنفيذ</h3>
              <ul className="space-y-2.5 text-[#475569]">
                {CORE_PILLARS.map((pillar) => (
                  <li key={pillar.slug}>
                    <Link
                      href={`/sectors/${pillar.slug}`}
                      className="transition-colors hover:text-[#163063]"
                    >
                      {pillar.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-[#163063]">القطاع غير الربحي</h3>
              <ul className="space-y-2.5 text-[#475569]">
                <li>
                  <Link
                    href="/non-profit"
                    className="transition-colors hover:text-[#163063]"
                  >
                    التكامل مع حاضنة الجمعيات
                  </Link>
                </li>
                <li>
                  <Link
                    href="/impact"
                    className="transition-colors hover:text-[#163063]"
                  >
                    قياس الأثر
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-[#163063]">بيانات التواصل</h3>
              <ul className="space-y-2.5 text-[#475569]">
                <li>
                  <a
                    href={OFFICIAL_CONTACT.telUrl}
                    className="inline-flex items-center gap-2 transition-colors hover:text-[#163063]"
                  >
                    <Phone className="size-4 shrink-0 text-[#47A3B8]" />
                    <span
                      dir="ltr"
                      className="inline-block whitespace-nowrap font-mono"
                    >
                      {OFFICIAL_CONTACT.display}
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:info@rawasialomar.sa"
                    className="inline-flex items-center gap-2 transition-colors hover:text-[#163063]"
                  >
                    <Mail className="size-4 shrink-0 text-[#47A3B8]" />
                    <span
                      dir="ltr"
                      className="inline-block whitespace-nowrap font-mono"
                    >
                      info@rawasialomar.sa
                    </span>
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="size-4 shrink-0 text-[#47A3B8]" />
                  <span>{OFFICIAL_CONTACT.location}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#E2ECF5] pt-6 text-center text-xs text-[#475569] sm:flex-row sm:text-right">
            <p>
              ©{" "}
              <span
                dir="ltr"
                className="inline-block whitespace-nowrap font-mono"
              >
                2026
              </span>{" "}
              رواسي العمر. جميع الحقوق محفوظة.
            </p>
            <LegalModals />
          </div>
        </div>
      </footer>

      <AIAssistantWidget />
    </div>
  );
}
