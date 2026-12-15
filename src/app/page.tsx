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
        {/* 2. Section 1 — Signature 3-Pillar Hero */}
        <section className="bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-20 sm:px-6 md:py-28 lg:grid-cols-12 lg:gap-16 lg:px-8">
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

              <div className="mt-8 flex flex-wrap items-center gap-5">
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
              <div className="w-full max-w-[440px]">
                <svg
                  viewBox="0 0 420 420"
                  className="h-auto w-full"
                  role="img"
                  aria-label="العمارة المؤسسية — رواسي العمر"
                >
                  <defs>
                    <clipPath id="rawasi-three-pillars">
                      <rect x="48" y="138" width="96" height="232" rx="14" />
                      <rect x="162" y="88" width="96" height="282" rx="14" />
                      <rect x="276" y="42" width="96" height="328" rx="14" />
                    </clipPath>
                  </defs>
                  <circle cx="210" cy="210" r="176" fill="#F2F8FC" />
                  <image
                    href="/images/hero-architecture.jpg"
                    x="30"
                    y="30"
                    width="360"
                    height="360"
                    preserveAspectRatio="xMidYMid slice"
                    clipPath="url(#rawasi-three-pillars)"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Subtle Curved Teal Wave Divider */}
          <div aria-hidden="true" className="w-full overflow-hidden leading-none">
            <svg
              viewBox="0 0 1440 56"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-full sm:h-12 md:h-14"
              preserveAspectRatio="none"
            >
              <path
                d="M0 36C240 6 480 6 720 28C960 50 1200 50 1440 20"
                stroke="#47A3B8"
                strokeWidth="1.5"
                strokeOpacity="0.75"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>
        </section>

        {/* 3. Section 2 — Interactive Sectors & Connected 5-Step Timeline */}
        <section id="sectors" className="scroll-mt-24 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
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
