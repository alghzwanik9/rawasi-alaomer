import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { EXECUTION_STEPS } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "الاستدامة وقياس الأثر | رواسي العمر",
  description:
    "منهجية رواسي العمر في توثيق المخرجات وبناء المعززات المستقبلية وقياس الأثر المستدام والعائد الاجتماعي على الاستثمار (SROI).",
};

const IMPACT_PHASES = [
  {
    index: "01",
    title: "تحديد خط الأساس المؤهل",
    desc: "استلام الاحتياج المؤهل ورصد المؤشرات المستهدفة قبل هندسة الحلول التقنية والتنفيذية.",
  },
  {
    index: "02",
    title: "مؤشرات الأداء الرقمية",
    desc: "تضمين أدوات الرصد ومؤشرات الأداء داخل المنصات الرقمية ومسارات التنفيذ منذ اليوم الأول.",
  },
  {
    index: "03",
    title: "التمكين والتحقق التشغيلي",
    desc: "متابعة إطلاق الحلول وتمكين فرق العمل مع توثيق الشواهد والمخرجات الفعلية بدقة.",
  },
  {
    index: "04",
    title: "الاستدامة وقياس العائد",
    desc: "تقييم القيمة المجتمعية والمؤسسية المتحققة وبناء المعززات الداعمة لاستمرار الأثر.",
  },
];

export default function ImpactPage() {
  return (
    <div dir="rtl" className="w-full bg-white text-[#163063]">
      {/* Hero */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#47A3B8] sm:text-sm">
            الاستدامة وقياس الأثر
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight text-[#163063] md:text-5xl">
            نحوّل المشاريع إلى{" "}
            <span className="text-[#47A3B8]">أثر باقٍ.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-[1.65] text-[#475569]">
            نعتمد إطاراً رقمياً وتنفيذياً منضبطاً لتوثيق المخرجات وقياس العائد
            الاجتماعي على الاستثمار{" "}
            <span
              dir="ltr"
              className="inline-block whitespace-nowrap font-mono font-medium text-[#163063]"
            >
              (SROI)
            </span>{" "}
            بما يضمن وضوح النتائج واستدامة القيمة بعد الإطلاق والتمكين.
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
      <section className="border-y border-[#E2ECF5] bg-[#F2F8FC] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#163063] md:text-3xl">
            إطار قياس <span className="text-[#47A3B8]">الأثر.</span>
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {IMPACT_PHASES.map((phase) => (
              <div
                key={phase.index}
                className="rounded-2xl border border-[#E2ECF5] bg-white p-6"
              >
                <span
                  dir="ltr"
                  className="inline-block whitespace-nowrap font-mono text-xs font-semibold text-[#47A3B8]"
                >
                  {phase.index}
                </span>
                <h3 className="mt-3 text-lg font-bold text-[#163063]">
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

      {/* 5-Step Connected Execution Pipeline */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#163063] md:text-3xl">
            من الاحتياج المؤهل إلى{" "}
            <span className="text-[#47A3B8]">استدامة الأثر.</span>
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
                    className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#2360A5]/35 bg-[#F2F8FC] font-mono text-sm font-bold text-[#163063] ring-4 ring-white"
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
