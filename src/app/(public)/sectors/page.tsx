import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "القطاعات | مساران. أثر واحد - رواسي العمر",
  description:
    "مسارا التنفيذ في رواسي العمر: التقنية والحلول الرقمية، والمشاريع المجتمعية، عبر منهجية منضبطة من خمس مراحل.",
};

const SECTORS = [
  {
    index: "01",
    title: "التقنية والحلول الرقمية",
    image: "/images/sector-tech.jpg",
    alt: "التقنية والحلول الرقمية — رواسي العمر",
    desc: "تصميم وتطوير المنصات الرقمية والأنظمة التشغيلية ولوحات المتابعة التي تدعم كفاءة تنفيذ المشاريع وقياس أثرها.",
    highlights: [
      "بناء المنصات والتطبيقات التشغيلية للمشاريع",
      "أتمتة إجراءات المتابعة والتوثيق والتقارير",
      "تطوير لوحات مؤشرات الأداء وقياس الأثر",
    ],
  },
  {
    index: "02",
    title: "المشاريع المجتمعية",
    image: "/images/sector-community.jpg",
    alt: "المشاريع المجتمعية — رواسي العمر",
    desc: "تطوير وتنفيذ المبادرات والبرامج المجتمعية والتنموية من مرحلة دراسة الاحتياج وحتى الإغلاق الموثق وقياس الأثر.",
    highlights: [
      "إعداد وتصميم المبادرات وبرامج الأثر المجتمعي",
      "إدارة التنفيذ الميداني وضبط الجودة والميزانيات",
      "التوثيق الشامل وتقارير الإغلاق المعتمدة",
    ],
  },
];

const METHODOLOGY_STEPS = [
  { index: "01", title: "دراسة الاحتياج" },
  { index: "02", title: "التخطيط والتصميم" },
  { index: "03", title: "التنفيذ والإنجاز" },
  { index: "04", title: "المتابعة والتوثيق" },
  { index: "05", title: "الإغلاق والأثر" },
];

export default function SectorsOverviewPage() {
  return (
    <div dir="rtl" className="w-full bg-white text-[#163063]">
      {/* Header */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs font-semibold text-[#47A3B8]">
            قطاعات التنفيذ
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-tight text-[#163063] md:text-5xl">
            مساران. أثر <span className="text-[#47A3B8]">واحد.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#526071]">
            نركّز قدراتنا التنفيذية في مسارين متكاملين يصنعان قيمة حقيقية تمتد
            لما بعد التسليم، وفق منهجية موحدة من الفكرة حتى استقرار الأثر.
          </p>
        </div>
      </section>

      {/* Two Sectors Editorial Showcase */}
      <section className="border-t border-[#E2ECF5] bg-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl space-y-20 px-6">
          {SECTORS.map((sector, idx) => (
            <article
              key={sector.index}
              className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12"
            >
              <div
                className={
                  idx % 2 === 1 ? "lg:order-2 lg:col-span-6" : "lg:col-span-6"
                }
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#F2F8FC]">
                  <Image
                    src={sector.image}
                    alt={sector.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div
                className={
                  idx % 2 === 1
                    ? "text-right lg:order-1 lg:col-span-6"
                    : "text-right lg:col-span-6"
                }
              >
                <span
                  dir="ltr"
                  className="inline-block whitespace-nowrap font-mono text-xs font-semibold text-[#47A3B8]"
                >
                  {sector.index}
                </span>
                <h2 className="mt-2 text-2xl font-bold text-[#163063] md:text-3xl">
                  {sector.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#526071]">
                  {sector.desc}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-[#E2ECF5] pt-6 text-sm text-[#163063]">
                  {sector.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span className="size-1.5 shrink-0 rounded-full bg-[#47A3B8]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Link
                    href="/start-project"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#163063] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2360A5]"
                  >
                    <span>حدثنا عن مشروعك</span>
                    <ArrowLeft className="size-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5-Step Methodology */}
      <section className="border-t border-[#E2ECF5] bg-[#F2F8FC] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-2xl font-bold text-[#163063] md:text-3xl">
            جهة واحدة… مسار <span className="text-[#47A3B8]">واضح.</span>
          </h2>

          <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-5">
            {METHODOLOGY_STEPS.map((step) => (
              <div key={step.index} className="border-t border-[#E2ECF5] pt-5">
                <span
                  dir="ltr"
                  className="inline-block whitespace-nowrap font-mono text-xs font-semibold text-[#47A3B8]"
                >
                  {step.index}
                </span>
                <h3 className="mt-2.5 text-base font-bold text-[#163063]">
                  {step.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Navy CTA */}
      <section className="bg-[#163063] py-20 text-center md:py-24">
        <div className="mx-auto max-w-7xl px-6">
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
