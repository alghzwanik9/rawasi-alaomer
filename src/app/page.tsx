import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { PublicHeader } from "@/components/public/PublicHeader";
import { AIAssistantWidget } from "@/components/public/AIAssistantWidget";

const SECTORS = [
  {
    index: "01",
    title: "التقنية والحلول الرقمية",
    image: "/images/sector-tech.jpg",
    alt: "التقنية والحلول الرقمية — رواسي العمر",
    href: "/start-project",
  },
  {
    index: "02",
    title: "المشاريع المجتمعية",
    image: "/images/sector-community.jpg",
    alt: "المشاريع المجتمعية — رواسي العمر",
    href: "/start-project",
  },
];

const METHODOLOGY_STEPS = [
  { index: "01", title: "دراسة الاحتياج" },
  { index: "02", title: "التخطيط والتصميم" },
  { index: "03", title: "التنفيذ والإنجاز" },
  { index: "04", title: "المتابعة والتوثيق" },
  { index: "05", title: "الإغلاق والأثر" },
];

const NONPROFIT_PILLARS = [
  {
    index: "01",
    title: "الاستراتيجية وبرامج الأثر",
    stripeClass: "bg-[#163063]",
  },
  {
    index: "02",
    title: "بناء القدرات والتطوع",
    stripeClass: "bg-[#2360A5]",
  },
  {
    index: "03",
    title: "التقنية وقياس الأثر",
    stripeClass: "bg-[#47A3B8]",
  },
];

export default function HomePage() {
  return (
    <div dir="rtl" className="flex min-h-screen flex-col bg-white text-[#163063]">
      {/* 1. Unified Public Header */}
      <PublicHeader />

      <main className="flex-1">
        {/* 2. Section 1 — Signature 4-Pillar Architectural Hero */}
        <section className="bg-gradient-to-b from-white via-[#FCFDFE] to-[#F4F9FD]">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 pt-10 pb-6 sm:px-6 md:gap-12 md:pt-20 md:pb-14 lg:grid-cols-12 lg:gap-14 lg:px-8">
            <div className="text-right lg:col-span-6">
              <p className="text-xs font-semibold text-[#47A3B8]">
                رواسي العمر — شريكك التنفيذي
              </p>

              <h1 className="mt-4 text-4xl font-bold leading-tight text-[#163063] md:text-5xl">
                نحوّل المشاريع إلى{" "}
                <span className="text-[#47A3B8]">أثر.</span>
              </h1>

              <p className="mt-5 max-w-lg text-base leading-[1.65] text-[#475569]">
                شركة سعودية متخصصة في تطوير وتنفيذ المشاريع، نجمع الخبرات تحت
                مظلة واحدة لنصنع قيمة حقيقية تمتد لما بعد التسليم.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-5 md:mt-8">
                <Link
                  href="/start-project"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-[#163063] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#2360A5]"
                >
                  <span>حدثنا عن مشروعك</span>
                  <ArrowLeft className="size-4" />
                </Link>

                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-[#163063] transition-colors hover:text-[#2360A5]"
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
                    {/* Soft Atmospheric Radial Halo Feathering Seamlessly into Hero Surface */}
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

                    {/* Crisp Architectural Inner Disc */}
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

                    {/* Soft Dimensional Elevation Shadow for Pillars & Arc */}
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

                    {/* Exact Upright 4-Pillar Emblem Mask with Parallel Curved Base */}
                    <clipPath id="rawasi-upright-pillars">
                      {/* Pillar 1 (Left — Deep Royal Navy) */}
                      <path d="M106 320 L106 212 L159 190 L159 310 Q132.5 314.5 106 320 Z" />
                      {/* Pillar 2 (Mid-Left — Corporate Blue) */}
                      <path d="M171 308 L171 155 L224 133 L224 304 Q197.5 305.5 171 308 Z" />
                      {/* Pillar 3 (Apex Spire — Sky Cerulean) */}
                      <path d="M236 304 L236 106 L289 84 L289 308 Q262.5 305.5 236 304 Z" />
                      {/* Pillar 4 (Right — Turquoise Teal) */}
                      <path d="M301 310 L301 177 L354 155 L354 320 Q327.5 314.5 301 310 Z" />
                    </clipPath>

                    {/* Subtle Luminous Daylight Glaze Across Building Facade */}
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

                    {/* Signature Horizon Arc Brand Gradient */}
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

                  {/* Layered Feathered Architectural Backdrop */}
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

                  {/* Optically Centered Elevation Group (Pillars + Flush Crowns + Contained Arc) */}
                  <g filter="url(#rawasi-emblem-shadow)">
                    {/* Masked Modern Architectural Towers + Flush Colored Roof Crowns */}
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

                      {/* Flush Brand-Colored Top Bevels Clipped Cleanly Inside Each Pillar */}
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

                    {/* Crisp Hairline Architectural Framing Around Each Pillar */}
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

                    {/* Signature Curved Horizon Arc with Generous Margin Inside Disc */}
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
          <div aria-hidden="true" className="w-full overflow-hidden leading-none bg-white">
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

        {/* 3. Section 2 — Interactive Sectors & Connected 5-Step Timeline */}
        <section id="sectors" className="scroll-mt-24 bg-white">
          <div className="mx-auto max-w-7xl px-4 pt-20 pb-16 sm:px-6 md:pt-28 md:pb-24 lg:px-8">
            {/* Part A: Sectors */}
            <div>
              <h2 className="text-2xl font-bold text-[#163063] md:text-3xl">
                مساران. أثر <span className="text-[#47A3B8]">واحد.</span>
              </h2>

              <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
                {SECTORS.map((sector) => (
                  <Link
                    key={sector.index}
                    href={sector.href}
                    className="group relative block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#E2ECF5] bg-[#F2F8FC] transition-colors hover:border-[#3488C4]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4] focus-visible:ring-offset-2"
                  >
                    <Image
                      src={sector.image}
                      alt={sector.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-x-0 bottom-0 z-10">
                      <div className="mx-4 mb-4 flex items-center justify-between rounded-xl border border-[#E2ECF5]/80 bg-white/95 p-4 backdrop-blur-sm transition-colors group-hover:border-[#3488C4]/40">
                        <div className="flex items-center gap-3">
                          <span
                            dir="ltr"
                            className="inline-block whitespace-nowrap font-mono text-sm font-semibold text-[#47A3B8]"
                          >
                            {sector.index}
                          </span>
                          <h3 className="text-lg font-bold text-[#163063]">
                            {sector.title}
                          </h3>
                        </div>
                        <ArrowLeft
                          aria-hidden="true"
                          className="size-4 shrink-0 text-[#2360A5] opacity-60 transition-all duration-200 group-hover:-translate-x-1 group-hover:opacity-100 md:opacity-0 md:group-focus-visible:opacity-100"
                        />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Part B: Methodology — Connected Horizontal Architectural Timeline */}
            <div className="mt-20 border-t border-[#E2ECF5] pt-16">
              <h2 className="text-2xl font-bold text-[#163063] md:text-3xl">
                جهة واحدة… مسار <span className="text-[#47A3B8]">واضح.</span>
              </h2>

              <div className="relative mt-12">
                {/* Desktop horizontal 1px connecting line */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[10%] right-[10%] top-5 hidden h-px bg-[#E2ECF5] md:block"
                />
                {/* Mobile vertical 1px connecting line */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-5 right-5 top-5 w-px bg-[#E2ECF5] md:hidden"
                />

                <ol className="relative grid grid-cols-1 gap-6 md:grid-cols-5 md:gap-4">
                  {METHODOLOGY_STEPS.map((step) => (
                    <li
                      key={step.index}
                      className="relative flex items-center gap-4 md:flex-col md:items-center md:gap-0 md:text-center"
                    >
                      <span
                        dir="ltr"
                        className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#2360A5]/30 bg-[#F2F8FC] font-mono text-sm font-bold text-[#163063] ring-4 ring-white"
                      >
                        {step.index}
                      </span>
                      <h3 className="text-base font-bold text-[#163063] md:mt-4">
                        {step.title}
                      </h3>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Section 3 — Non-Profit Sector with Signature Top-Stripe Cards */}
        <section
          id="non-profit"
          className="scroll-mt-24 border-y border-[#E2ECF5] bg-[#F2F8FC] py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-[#163063] md:text-3xl">
                نخدم الجمعيات كما نخدم{" "}
                <span className="text-[#47A3B8]">المشاريع.</span>
              </h2>

              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#E2ECF5] bg-white px-4 py-1.5 text-sm text-[#163063]">
                <span className="size-1.5 shrink-0 rounded-full bg-[#47A3B8]" />
                <span>
                  شريك تنفيذي ومساند لحاضنة الجمعيات لتنمية المنظمات غير الربحية
                </span>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
              {NONPROFIT_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="relative overflow-hidden rounded-2xl border border-[#E2ECF5] bg-white p-8"
                >
                  <div
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-1 ${pillar.stripeClass}`}
                  />
                  <span
                    dir="ltr"
                    className="inline-block whitespace-nowrap font-mono text-sm font-semibold text-[#47A3B8]"
                  >
                    {pillar.index}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-[#163063]">
                    {pillar.title}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Section 4 — Brand Philosophy & Deep Navy CTA */}
        <section className="bg-white py-20 text-center md:py-28">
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
                className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 font-bold text-[#163063] transition-colors hover:bg-[#F2F8FC]"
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
                  <Link href="/start-project" className="transition-colors hover:text-[#163063]">
                    تواصل معنا
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-[#163063]">القطاعات</h3>
              <ul className="space-y-2.5 text-[#475569]">
                <li>
                  <a href="#sectors" className="transition-colors hover:text-[#163063]">
                    التقنية والحلول الرقمية
                  </a>
                </li>
                <li>
                  <a href="#sectors" className="transition-colors hover:text-[#163063]">
                    المشاريع المجتمعية
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-[#163063]">القطاع غير الربحي</h3>
              <ul className="space-y-2.5 text-[#475569]">
                <li>
                  <Link href="/non-profit" className="transition-colors hover:text-[#163063]">
                    الشراكة مع حاضنة الجمعيات
                  </Link>
                </li>
                <li>
                  <Link href="/impact" className="transition-colors hover:text-[#163063]">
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
                    href="tel:+966538881885"
                    className="inline-flex items-center gap-2 transition-colors hover:text-[#163063]"
                  >
                    <Phone className="size-4 shrink-0 text-[#47A3B8]" />
                    <span dir="ltr" className="inline-block whitespace-nowrap font-mono">
                      +966 53 888 1885
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:info@rawasialomar.sa"
                    className="inline-flex items-center gap-2 transition-colors hover:text-[#163063]"
                  >
                    <Mail className="size-4 shrink-0 text-[#47A3B8]" />
                    <span dir="ltr" className="inline-block whitespace-nowrap font-mono">
                      info@rawasialomar.sa
                    </span>
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="size-4 shrink-0 text-[#47A3B8]" />
                  <span>الرياض، المملكة العربية السعودية</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-[#E2ECF5] pt-6 text-center text-xs text-[#475569]">
            © <span dir="ltr" className="inline-block whitespace-nowrap font-mono">2026</span> رواسي العمر. جميع الحقوق محفوظة.
          </div>
        </div>
      </footer>

      <AIAssistantWidget />
    </div>
  );
}
