import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "قياس الأثر | رواسي العمر",
  description:
    "منهجية رواسي العمر في توثيق المخرجات وقياس الأثر المستدام والعائد الاجتماعي على الاستثمار (SROI).",
};

const IMPACT_PHASES = [
  {
    index: "01",
    title: "تحديد خط الأساس",
    desc: "رصد الاحتياج الفعلي والفجوة المستهدفة قبل البدء في تصميم وتنفيذ المشروع.",
  },
  {
    index: "02",
    title: "ضبط المدخلات والموارد",
    desc: "توجيه الميزانية والجدول الزمني والموارد التشغيلية وفق نطاق واضح.",
  },
  {
    index: "03",
    title: "التحقق والتوثيق",
    desc: "متابعة الإنجاز وتوثيق الشواهد والمخرجات بمؤشرات أداء قابلة للتحقق.",
  },
  {
    index: "04",
    title: "قياس الأثر المستدام",
    desc: "تقييم القيمة المجتمعية والاقتصادية المتحققة بعد اكتمال المشروع.",
  },
];

const PIPELINE_STAGES = [
  {
    index: "01",
    title: "دراسة وتصميم المسار",
    desc: "تحويل فكرة المشروع إلى خطة تنفيذية محددة المراحل والمخرجات.",
  },
  {
    index: "02",
    title: "التنفيذ والمتابعة",
    desc: "إدارة التنفيذ عبر نقطة مسؤولية واحدة تضمن الالتزام بالجودة والوقت.",
  },
  {
    index: "03",
    title: "الإغلاق وتوثيق الأثر",
    desc: "إغلاق منظم للمشروع مع تقارير أثر واضحة تدعم استدامة القيمة.",
  },
];

export default function ImpactPage() {
  return (
    <div dir="rtl" className="w-full bg-white text-[#163063]">
      {/* Hero */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs font-semibold text-[#47A3B8]">
            منهجية قياس الأثر
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight text-[#163063] md:text-5xl">
            نحوّل المشاريع إلى{" "}
            <span className="text-[#47A3B8]">أثر باقٍ.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#526071]">
            نعتمد إطاراً منضبطاً لتوثيق المخرجات وقياس العائد الاجتماعي على
            الاستثمار{" "}
            <span dir="ltr" className="inline-block whitespace-nowrap">
              (SROI)
            </span>{" "}
            بما يضمن وضوح النتائج واستدامة الأثر بعد اكتمال التنفيذ.
          </p>

          <div className="mt-8">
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

      {/* 4 Impact Phases */}
      <section className="border-y border-[#E2ECF5] bg-[#F2F8FC] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-2xl font-bold text-[#163063] md:text-3xl">
            إطار قياس <span className="text-[#47A3B8]">الأثر.</span>
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {IMPACT_PHASES.map((phase) => (
              <div
                key={phase.index}
                className="border-t border-[#E2ECF5] pt-5"
              >
                <span
                  dir="ltr"
                  className="inline-block whitespace-nowrap font-mono text-xs font-semibold text-[#47A3B8]"
                >
                  {phase.index}
                </span>
                <h3 className="mt-2.5 text-lg font-bold text-[#163063]">
                  {phase.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#526071]">
                  {phase.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Execution Pipeline */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-2xl font-bold text-[#163063] md:text-3xl">
            من الفكرة إلى <span className="text-[#47A3B8]">استقرار الأثر.</span>
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {PIPELINE_STAGES.map((stage) => (
              <div
                key={stage.index}
                className="border-r border-[#E2ECF5] py-1 pr-6"
              >
                <span
                  dir="ltr"
                  className="inline-block whitespace-nowrap font-mono text-xs font-semibold text-[#47A3B8]"
                >
                  {stage.index}
                </span>
                <h3 className="mt-2 text-lg font-bold text-[#163063]">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#526071]">
                  {stage.desc}
                </p>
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
