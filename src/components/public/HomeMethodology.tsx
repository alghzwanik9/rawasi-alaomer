import React from "react";
import Link from "next/link";
import { ShieldCheck, ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const STEPS = [
  {
    num: "01",
    title: "التشخيص والدراسة",
    desc: "تحليل الاحتياج، دراسات الجدوى، وفحص المتطلبات النظامية والميدانية المبدئية.",
    phase: "التأسيس",
  },
  {
    num: "02",
    title: "التخطيط والتصميم",
    desc: "وضع خطة العمل الشاملة، المخططات التشغيلية، واعتماد مصفوفة الحوكمة والمخاطر.",
    phase: "الهيكلة",
  },
  {
    num: "03",
    title: "التنفيذ والتشييد",
    desc: "تفعيل فرق العمل الميدانية والتوريدات وتطبيق بروتوكولات السلامة ومراقبة الجودة.",
    phase: "البناء الميداني",
  },
  {
    num: "04",
    title: "التسليم والاعتماد",
    desc: "الفحص الفني الدقيق، توثيق المخرجات، واستخراج التراخيص والاعتمادات النهائية.",
    phase: "المطابقة",
  },
  {
    num: "05",
    title: "التشغيل واستدامة الأثر",
    desc: "إطلاق العمليات التشغيلية، الإشراف المستمر، وقياس مؤشرات العائد الاجتماعي والاقتصادي.",
    phase: "الاستدامة",
  },
];

export function HomeMethodology() {
  return (
    <section
      dir="rtl"
      className="w-full scroll-mt-24 border-t border-[#E2ECF5] bg-[#F2F8FC]/60 py-12 sm:py-16 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8 max-w-2xl text-right md:mb-12">
          <Badge
            variant="secondary"
            className="border border-[#3488C4]/20 bg-white px-3 py-1 text-xs font-semibold text-[#2360A5]"
          >
            منهجية رواسي العمر
          </Badge>
          <h2 className="mt-3 text-2xl font-bold leading-snug text-[#163063] md:text-3xl">
            رحلة متقنة من الفكرة إلى استقرار الأثر
          </h2>
          <p className="mt-2.5 text-[15px] font-normal leading-[1.65] text-[#475569] md:mt-3 md:text-base">
            نتبع نموذج عمل تنفيذي منضبط يضمن التحكم الصارم بالجودة وتوثيق
            الاعتمادات في كل مرحلة من مراحل المشروع.
          </p>
        </div>

        {/* Clean 5-Stage Architectural Timeline */}
        <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {STEPS.map((step, idx) => (
            <div
              key={step.num}
              className="relative flex flex-col justify-between text-right"
            >
              {idx < STEPS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-5 end-[-1.5rem] start-10 hidden h-px bg-[#E2ECF5] lg:block"
                />
              )}

              <div>
                <div className="mb-3 flex items-center gap-3 md:mb-5">
                  <span className="relative z-10 flex size-10 items-center justify-center rounded-full border border-[#E2ECF5] bg-white font-mono text-xs font-bold text-[#163063] tabular-nums">
                    <span dir="ltr" className="inline-block whitespace-nowrap">
                      {step.num}
                    </span>
                  </span>
                  <Badge
                    variant="secondary"
                    className="relative z-10 border border-[#3488C4]/20 bg-[#F2F8FC] px-2.5 py-0.5 text-xs font-medium text-[#2360A5]"
                  >
                    {step.phase}
                  </Badge>
                </div>

                <h3 className="text-base font-semibold text-[#1E293B] md:text-lg">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm font-normal leading-[1.65] text-[#475569] md:mt-2 md:text-[15px]">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Governance Assurance Bar */}
        <div className="mt-8 rounded-2xl border border-[#E2ECF5] bg-white p-5 md:mt-12 md:p-8">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4 text-right">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[#E2ECF5] bg-[#F2F8FC] text-[#2360A5]">
                <ShieldCheck className="size-5" />
              </div>
              <div className="space-y-1.5">
                <Badge
                  variant="secondary"
                  className="border border-[#3488C4]/20 bg-[#F2F8FC] px-2.5 py-0.5 text-xs font-semibold text-[#2360A5]"
                >
                  <span>حوكمة موثقة بنسبة</span>{" "}
                  <span
                    dir="ltr"
                    className="inline-block whitespace-nowrap font-mono"
                  >
                    100%
                  </span>
                </Badge>
                <h3 className="text-lg font-semibold text-[#1E293B] md:text-xl">
                  تقارير أداء دورية وشفافية مطلقة في كل خطوة
                </h3>
                <p className="max-w-2xl text-[15px] font-normal leading-[1.65] text-[#475569] md:text-base">
                  يحصل شركاؤنا على لوحات متابعة رقمية وتقارير أداء دورية تضمن
                  الإشراف اللحظي على مراحل المشروع ومؤشرات الأداء الرئيسية{" "}
                  <span dir="ltr" className="inline-block whitespace-nowrap">
                    (KPIs)
                  </span>
                  {"\u200F"}.
                </p>
              </div>
            </div>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="shrink-0 border-[#CBD5E1] bg-white text-[#163063] hover:bg-[#F2F8FC]"
            >
              <Link href="/impact">
                <span>منهجية قياس الأثر</span>
                <ArrowLeft className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeMethodology;
