import React from "react";
import Link from "next/link";
import { ShieldCheck, ArrowLeft } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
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
    <section className="w-full border-t border-border bg-secondary/40 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-2xl text-right">
          <p className="text-xs font-semibold tracking-wide text-brand-blue">
            منهجية رواسي العمر
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            رحلة متقنة من الفكرة إلى استقرار الأثر
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            نتبع نموذج عمل تنفيذي منضبط يضمن التحكم الصارم بالجودة وتوثيق
            الاعتمادات في كل مرحلة من مراحل المشروع.
          </p>
        </div>

        {/* Clean 5-Stage Architectural Timeline */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {STEPS.map((step, idx) => (
            <div
              key={step.num}
              className="relative flex flex-col justify-between text-right"
            >
              {/* Clean segment connector between stages (stops cleanly at stage 05) */}
              {idx < STEPS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-5 end-[-1.5rem] start-10 hidden h-px bg-border lg:block"
                />
              )}

              <div>
                <div className="mb-5 flex items-center gap-3">
                  <span className="relative z-10 flex size-10 items-center justify-center rounded-full border border-border bg-background font-mono text-xs font-bold text-primary tabular-nums">
                    {step.num}
                  </span>
                  <Badge
                    variant="secondary"
                    className="relative z-10 border border-border bg-background text-[11px] font-medium text-brand-blue"
                  >
                    {step.phase}
                  </Badge>
                </div>

                <h3 className="text-base font-bold text-primary">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Governance Assurance Bar */}
        <Card className="mt-14 border border-border bg-background ring-0">
          <CardContent className="flex flex-col items-start justify-between gap-6 p-6 sm:p-8 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4 text-right">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-border bg-secondary text-brand-blue">
                <ShieldCheck className="size-5" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold text-brand-teal">
                  حوكمة موثقة بنسبة 100%
                </p>
                <h3 className="text-lg font-bold text-primary sm:text-xl">
                  تقارير أداء دورية وشفافية مطلقة في كل خطوة
                </h3>
                <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  يحصل شركاؤنا على لوحات متابعة رقمية وتقارير أداء دورية تضمن
                  الإشراف اللحظي على مراحل المشروع ومؤشرات الأداء الرئيسية{" "}
                  <bdi dir="ltr">(KPIs)</bdi>{"\u200F"}.
                </p>
              </div>
            </div>

            <Button asChild variant="outline" size="lg" className="shrink-0">
              <Link href="/impact">
                <span>منهجية قياس الأثر</span>
                <ArrowLeft className="size-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

export default HomeMethodology;
