import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import {
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  Clock,
  ArrowLeft,
  BarChart3,
  FileSpreadsheet,
  Compass,
  Database,
  Sliders,
  CheckCircle,
  Lock,
} from "lucide-react";
import { TURNKEY_BLUEPRINTS, STRUCTURAL_METRICS } from "@/data/siteContent";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "منهجية قياس الأثر ونماذج التنفيذ | رواسي العمر",
  description:
    "منهجية قياس الأثر ونماذج التنفيذ الجاهزة للانطلاق (Turnkey Blueprints) في رواسي العمر، وحوكمة قياس العائد الاجتماعي على الاستثمار (SROI) المهيأة للربط المباشر مع لوحة الإدارة.",
};

const SROI_PHASES = [
  {
    step: "01",
    title: "تحديد خط الأساس (Baseline)",
    desc: "رصد الوضع الراهن ودراسة الفجوة التنموية أو التشغيلية والاحتياج الفعلي قبل البدء الميداني.",
    icon: Compass,
  },
  {
    step: "02",
    title: "ضبط المدخلات والموارد",
    desc: "حوكمة التكلفة وساعات العمل والموارد المخصصة لكل بند من بنود المشروع دون هدر أو تكاليف خفية.",
    icon: FileSpreadsheet,
  },
  {
    step: "03",
    title: "تحقق المخرجات والجودة",
    desc: "الفحص الفني الدقيق والمطابقة الهندسية والنظامية عند التسليم لضمان الجاهزية بنسبة 100%.",
    icon: ShieldCheck,
  },
  {
    step: "04",
    title: "قياس الأثر المستدام (SROI)",
    desc: "تقييم العائد الاجتماعي والاقتصادي المتحقق للمستفيدين والجهة بعد 6 و12 شهراً من استقرار التشغيل.",
    icon: BarChart3,
  },
];

const PIPELINE_STAGES = [
  {
    num: "01",
    label: "المرحلة الأولى",
    title: "تأهيل واستقبال الطلب",
    desc: "يصل الطلب عبر معالج التأهيل التفاعلي برقم مرجعي رسمي ومسارات واضحة مباشرة إلى نظام إدارة الطلبات.",
    icon: Sliders,
  },
  {
    num: "02",
    label: "المرحلة الثانية",
    title: "الإشراف والحوكمة في لوحة الإدارة",
    desc: "يتابع مديرو القطاعات وفريق الحوكمة مراحل الإنجاز الميداني ونسب التنفيذ المعتمدة خطوة بخطوة.",
    icon: Database,
  },
  {
    num: "03",
    label: "المرحلة الثالثة",
    title: "التوثيق ونشر الأثر المعتمد",
    desc: "عند اكتمال التسليم النهائي وقياس مؤشرات العائد الاجتماعي، تُنشر دراسة الحالة المحققة بالأرقام والوثائق الرسمية في هذا السجل.",
    icon: CheckCircle,
  },
];

export default function ImpactPage() {
  return (
    <div dir="rtl" className="w-full bg-white">
      {/* Hero */}
      <section className="w-full scroll-mt-24 border-b border-[#E2ECF5] bg-[#F2F8FC]/60 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <Badge
            variant="secondary"
            className="mb-6 gap-2 border border-[#3488C4]/20 bg-[#F2F8FC] px-3.5 py-1 text-xs font-semibold text-[#2360A5]"
          >
            <TrendingUp className="size-3.5 text-[#47A3B8]" />
            منهجية قياس الأثر ونماذج التنفيذ
          </Badge>

          <h1 className="mx-auto max-w-3xl text-3xl font-bold leading-[1.25] tracking-tight text-[#163063] md:text-[42px]">
            منهجية قياس الأثر ونماذج التنفيذ الجاهزة للانطلاق
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-[15px] font-normal leading-[1.65] text-[#475569] md:text-base">
            نعتمد نموذجاً علمياً منضبطاً لقياس العائد الاجتماعي على الاستثمار{" "}
            <span dir="ltr" className="inline-block whitespace-nowrap">
              (SROI)
            </span>{" "}
            ونماذج تنفيذية معيارية مهيأة للربط الرقمي مع لوحة التحكم الإدارية،
            بما يضمن الشفافية والامتثال بنسبة{" "}
            <span
              dir="ltr"
              className="inline-block whitespace-nowrap font-mono font-semibold text-[#163063]"
            >
              100%
            </span>
            {"\u200F"}.
          </p>

          {/* Structural Metrics Bar */}
          <div className="mx-auto mt-8 flex max-w-4xl flex-wrap justify-center gap-3">
            {STRUCTURAL_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="inline-flex items-center gap-2.5 rounded-xl border border-[#E2ECF5] bg-white px-4 py-2 text-xs font-semibold text-[#1E293B]"
              >
                <span
                  dir="ltr"
                  className="inline-block whitespace-nowrap rounded-md border border-[#3488C4]/20 bg-[#F2F8FC] px-2 py-0.5 font-mono text-xs font-bold text-[#2360A5] tabular-nums"
                >
                  {metric.num}
                </span>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SROI & Post-Handover Measurement Framework */}
      <section className="w-full scroll-mt-24 border-b border-[#E2ECF5] bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="text-right">
              <Badge
                variant="secondary"
                className="border border-[#3488C4]/20 bg-[#F2F8FC] px-3 py-1 text-xs font-semibold text-[#2360A5]"
              >
                إطار القياس المعتمد
              </Badge>
              <h2 className="mt-3 text-2xl font-bold leading-snug text-[#163063] md:text-3xl">
                منهجية قياس العائد الاجتماعي والأثر بعد التسليم{" "}
                <span dir="ltr" className="inline-block whitespace-nowrap">
                  (SROI)
                </span>
              </h2>
            </div>
            <Badge
              variant="secondary"
              className="w-fit border border-[#3488C4]/20 bg-[#F2F8FC] px-3.5 py-1.5 text-xs font-semibold text-[#2360A5]"
            >
              مؤشرات كمية ونوعية موثقة
            </Badge>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SROI_PHASES.map((phase) => {
              const Icon = phase.icon;
              return (
                <article
                  key={phase.step}
                  className="flex flex-col justify-between rounded-2xl border border-[#E2ECF5] bg-white p-6 text-right transition-all duration-200 hover:border-[#3488C4] md:p-8"
                >
                  <div>
                    <div className="mb-5 flex items-center justify-between">
                      <div className="flex size-10 items-center justify-center rounded-xl border border-[#E2ECF5] bg-[#F2F8FC] text-[#2360A5]">
                        <Icon className="size-5" />
                      </div>
                      <span
                        dir="ltr"
                        className="inline-block whitespace-nowrap font-mono text-xs font-semibold text-[#475569] tabular-nums"
                      >
                        {phase.step}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-[#1E293B] md:text-xl">
                      {phase.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] font-normal leading-[1.65] text-[#475569]">
                      {phase.desc}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3 Ready-to-Deploy Turnkey Blueprints */}
      <section className="w-full scroll-mt-24 border-b border-[#E2ECF5] bg-[#F2F8FC]/60 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl text-right">
            <Badge
              variant="secondary"
              className="border border-[#3488C4]/20 bg-[#F2F8FC] px-3 py-1 text-xs font-semibold text-[#2360A5]"
            >
              نماذج تنفيذية جاهزة للانطلاق
            </Badge>
            <h2 className="mt-3 text-2xl font-bold leading-snug text-[#163063] md:text-3xl">
              ثلاث باقات معيارية تبدأ التنفيذ من اليوم الأول
            </h2>
            <p className="mt-3 text-[15px] font-normal leading-[1.65] text-[#475569] md:text-base">
              صممنا نماذج تشغيلية متكاملة تختصر مرحلة التخطيط وتجمع القطاعات
              المطلوبة في جدول زمني محدد ومخرجات تعاقدية واضحة.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
            {TURNKEY_BLUEPRINTS.map((bp) => (
              <article
                key={bp.code}
                className="flex flex-col justify-between rounded-2xl border border-[#E2ECF5] bg-white p-6 text-right transition-all duration-200 hover:border-[#3488C4] md:p-8"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span
                      dir="ltr"
                      className="inline-block whitespace-nowrap font-mono text-xs font-semibold text-[#475569]"
                    >
                      {bp.code}
                    </span>
                    <Badge
                      variant="secondary"
                      className="gap-1.5 border border-[#3488C4]/20 bg-[#F2F8FC] px-2.5 py-0.5 text-xs font-semibold text-[#2360A5]"
                    >
                      <Clock className="size-3.5" />
                      {bp.duration}
                    </Badge>
                  </div>

                  <h3 className="text-lg font-semibold leading-snug text-[#1E293B] md:text-xl">
                    {bp.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] font-normal leading-[1.65] text-[#475569] md:text-base">
                    {bp.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {bp.sectors.map((sec) => (
                      <Badge
                        key={sec}
                        variant="secondary"
                        className="rounded-md border border-[#3488C4]/20 bg-[#F2F8FC] px-2.5 py-0.5 text-xs font-medium text-[#2360A5]"
                      >
                        {sec}
                      </Badge>
                    ))}
                  </div>

                  <Separator className="my-5 bg-[#E2ECF5]" />

                  <div className="space-y-2.5">
                    <span className="block text-xs font-semibold text-[#163063]">
                      أبرز المخرجات المعتمدة:
                    </span>
                    {bp.deliverables.map((del) => (
                      <div
                        key={del}
                        className="flex items-start gap-2.5 text-[15px] leading-[1.65] text-[#475569]"
                      >
                        <CheckCircle2 className="mt-1 size-4 shrink-0 text-[#47A3B8]" />
                        <span>{del}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 border-t border-[#E2ECF5] pt-5">
                  <Button
                    asChild
                    size="lg"
                    className="w-full justify-center gap-2 bg-[#163063] text-white hover:bg-[#2360A5]"
                  >
                    <Link href={`/start-project?blueprint=${bp.code}`}>
                      <span>تفعيل هذا النموذج لمشروعك</span>
                      <ArrowLeft className="size-4" />
                    </Link>
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Live Projects Registry & Dashboard Readiness */}
      <section className="w-full scroll-mt-24 bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl text-right">
            <Badge
              variant="secondary"
              className="gap-1.5 border border-[#3488C4]/20 bg-[#F2F8FC] px-3 py-1 text-xs font-semibold text-[#2360A5]"
            >
              <Database className="size-3.5 text-[#47A3B8]" />
              سجل المشاريع الحية ودراسات الحالة
            </Badge>
            <h2 className="mt-3 text-2xl font-bold leading-snug text-[#163063] md:text-3xl">
              منظومة جاهزة لاستقبال ونشر المشاريع الحقيقية المعتمدة
            </h2>
            <p className="mt-3 text-[15px] font-normal leading-[1.65] text-[#475569] md:text-base">
              يرتبط هذا السجل مباشرة بقاعدة بيانات المنصة ولوحة التحكم الإدارية،
              لتوثيق ونشر دراسات الحالة الحقيقية فور اعتماد تسليمها الميداني
              وقياس أثرها التنموي الفعلي.
            </p>
          </div>

          {/* 3-Stage Pipeline */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
            {PIPELINE_STAGES.map((stage) => {
              const Icon = stage.icon;
              return (
                <article
                  key={stage.num}
                  className="rounded-2xl border border-[#E2ECF5] bg-white p-6 text-right transition-all duration-200 hover:border-[#3488C4] md:p-8"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex size-10 items-center justify-center rounded-xl border border-[#E2ECF5] bg-[#F2F8FC] text-[#2360A5]">
                      <Icon className="size-5" />
                    </div>
                    <span
                      dir="ltr"
                      className="inline-block whitespace-nowrap font-mono text-xs font-semibold text-[#475569] tabular-nums"
                    >
                      {stage.num}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-[#2360A5]">
                    {stage.label}
                  </span>
                  <h3 className="mt-1 text-lg font-semibold text-[#1E293B] md:text-xl">
                    {stage.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] font-normal leading-[1.65] text-[#475569]">
                    {stage.desc}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Credibility & Zero Slop Pledge Banner */}
          <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#E2ECF5] bg-[#F2F8FC]/60 p-6 md:flex-row md:items-center md:p-8">
            <div className="flex items-start gap-4 text-right">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[#E2ECF5] bg-white text-[#2360A5]">
                <ShieldCheck className="size-5 text-[#47A3B8]" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-[#1E293B] md:text-xl">
                  ميثاق الشفافية والمصداقية المهنية
                </h3>
                <p className="mt-1.5 max-w-2xl text-[15px] font-normal leading-[1.65] text-[#475569] md:text-base">
                  تلتزم رواسي العمر بالمصداقية المؤسسية التامة؛ لذا نتجنب تماماً
                  نشر أي أرقام مشاريع وهمية سابقة أو آراء عملاء مصطنعة. المشاريع
                  المنشورة ستكون دائماً موثقة ومبنية على وقائع تسليم فعلية.
                </p>
              </div>
            </div>

            <div className="flex w-full shrink-0 flex-wrap gap-3 md:w-auto">
              <Button
                asChild
                size="lg"
                className="w-full bg-[#163063] text-white hover:bg-[#2360A5] md:w-auto"
              >
                <Link href="/start-project">
                  <span>ابدأ مشروعك</span>
                  <ArrowLeft className="size-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full border-[#CBD5E1] bg-white text-[#163063] hover:bg-[#F2F8FC] md:w-auto"
              >
                <Link href="/login">
                  <Lock className="size-4 text-[#2360A5]" />
                  <span>دخول لوحة التحكم</span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
