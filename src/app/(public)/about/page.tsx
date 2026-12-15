import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "من نحن | فلسفة الرواسي والعمر - رواسي العمر",
  description:
    "تعرّف على قصة وفلسفة رواسي العمر: الرواسي، أصل ثابت. والعمر هو المسافة التي يمتد فيها الأثر بعد التسليم.",
};

const PHILOSOPHY = [
  {
    index: "01",
    title: "الرواسي — أصل ثابت",
    desc: "الأساس الذي يُبنى عليه كل مشروع بدراسة واضحة للاحتياج، وتخطيط محكم للموارد والنطاق قبل الانطلاق.",
  },
  {
    index: "02",
    title: "العمر — أثر يمتد بعد التسليم",
    desc: "المسافة التي يمتد فيها الأثر الفعلي للمشروع عبر المتابعة والتوثيق والإغلاق المنضبط.",
  },
];

const EXECUTION_PILLARS = [
  {
    index: "01",
    title: "مظلة تنفيذية واحدة",
    desc: "نقطة مسؤولية واحدة تقود المشروع من دراسة الاحتياج وحتى الإغلاق الموثق دون تشتت.",
  },
  {
    index: "02",
    title: "وضوح قبل التنفيذ",
    desc: "تحديد النطاق والجدول الزمني والميزانية ومؤشرات الإنجاز قبل بدء التنفيذ.",
  },
  {
    index: "03",
    title: "التزام بالنتائج والأثر",
    desc: "توثيق المخرجات والشواهد وإغلاق المشاريع بصيغة واضحة تقيس الأثر الفعلي.",
  },
];

export default function AboutPage() {
  return (
    <div dir="rtl" className="w-full bg-white text-[#163063]">
      {/* Hero */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs font-semibold text-[#47A3B8]">
            من نحن — رواسي العمر
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight text-[#163063] md:text-5xl">
            ما نبنيه يُفترض أن <span className="text-[#47A3B8]">يبقى.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#526071]">
            شركة سعودية متخصصة في تطوير وتنفيذ المشاريع، نجمع الخبرات تحت مظلة
            واحدة لنصنع قيمة حقيقية تمتد لما بعد التسليم.
          </p>
        </div>
      </section>

      {/* Philosophy */}
      <section className="border-y border-[#E2ECF5] bg-[#F2F8FC] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-2xl font-bold text-[#163063] md:text-3xl">
            فلسفة «الرواسي» و<span className="text-[#47A3B8]">«العمر».</span>
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {PHILOSOPHY.map((item) => (
              <div
                key={item.index}
                className="border-r border-[#E2ECF5] py-1 pr-6"
              >
                <span
                  dir="ltr"
                  className="inline-block whitespace-nowrap font-mono text-xs font-semibold text-[#47A3B8]"
                >
                  {item.index}
                </span>
                <h3 className="mt-2 text-xl font-bold text-[#163063]">
                  {item.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#526071]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 inline-flex items-center gap-2 rounded-full border border-[#E2ECF5] bg-white px-4 py-1.5 text-sm text-[#163063]">
            <span className="size-1.5 shrink-0 rounded-full bg-[#47A3B8]" />
            <span>
              شريك تنفيذي ومساند لحاضنة الجمعيات لتنمية المنظمات غير الربحية
            </span>
          </div>
        </div>
      </section>

      {/* Execution Pillars */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-2xl font-bold text-[#163063] md:text-3xl">
            جهة واحدة… مسار <span className="text-[#47A3B8]">واضح.</span>
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {EXECUTION_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="border-r border-[#E2ECF5] py-1 pr-6"
              >
                <span
                  dir="ltr"
                  className="inline-block whitespace-nowrap font-mono text-xs font-semibold text-[#47A3B8]"
                >
                  {pillar.index}
                </span>
                <h3 className="mt-2 text-lg font-bold text-[#163063]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#526071]">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <Link
              href="/start-project"
              className="inline-flex items-center gap-2.5 rounded-xl bg-[#163063] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#2360A5]"
            >
              <span>حدثنا عن مشروعك</span>
              <ArrowLeft className="size-4" />
            </Link>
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
