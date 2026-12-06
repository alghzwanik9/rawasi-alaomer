import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import {
  Anchor,
  Compass,
  ShieldCheck,
  Target,
  Eye,
  Award,
  Layers,
  CheckCircle2,
  ArrowLeft,
  Sparkles,
} from "lucide-react";
import { StrategicPartnershipBanner } from "@/components/public/StrategicPartnershipBanner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "من نحن | فلسفة الرواسي والعمر وميثاق العمل - رواسي العمر",
  description:
    "تعرّف على قصة وفلسفة رواسي العمر: الرواسي للثبات والمتانة، والعمر لامتداد القيمة والأثر بعد التسليم، وميثاقنا التنفيذي لخدمة القطاع غير الربحي وقطاع الأعمال بالشراكة مع حاضنة الجمعيات.",
};

const EXECUTION_PILLARS = [
  {
    num: "01",
    title: "مظلة واحدة",
    desc: "نقطة اتصال ومسؤولية واحدة تدير كافة التخصصات والخدمات (التصميم، الدراسات، الميزانيات، التوثيق، والمتابعة) بدلاً من تشتت الجهة بين جهات متعددة.",
    icon: Layers,
  },
  {
    num: "02",
    title: "وضوح قبل التنفيذ",
    desc: "لا نبدأ العمل الميداني قبل اكتمال دراسة الاحتياج، اعتماد الميزانيات التفصيلية، وتحديد مؤشرات الأداء والاشتراطات النظامية بشفافية كاملة.",
    icon: Compass,
  },
  {
    num: "03",
    title: "تمام في الختام",
    desc: "إغلاق موثق ومعتمد للمشاريع، مقروناً بتسوية المخرجات، تقارير الأثر، والأرشفة الرقمية المحوكمة لضمان استدامة القيمة.",
    icon: Award,
  },
];

const PLEDGE_ITEMS = [
  "الشفافية المطلقة في الميزانيات والدراسات دون بنود مخفية",
  "الالتزام التام بمعايير الجهات المانحة والمركز الوطني للقطاع غير الربحي",
  "حماية وسرية بيانات الجمعيات والمشاريع والمستفيدين",
  "المصداقية العالية في مؤشرات المتابعة وتقارير الإغلاق النهائي",
];

export default function AboutPage() {
  return (
    <div dir="rtl" className="w-full bg-white">
      {/* Hero Header */}
      <section className="w-full scroll-mt-24 border-b border-[#E2ECF5] bg-[#F2F8FC]/60 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <Badge
            variant="secondary"
            className="mb-6 gap-2 border border-[#3488C4]/20 bg-[#F2F8FC] px-3.5 py-1 text-xs font-semibold text-[#2360A5]"
          >
            <span className="size-1.5 rounded-full bg-[#47A3B8]" />
            فلسفة التأسيس والهوية المؤسسية
          </Badge>

          <h1 className="mx-auto max-w-3xl text-3xl font-bold leading-[1.25] tracking-tight text-[#163063] md:text-[42px]">
            جهة واحدة، مسار واضح للتطوير والتنفيذ
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-[15px] font-normal leading-[1.65] text-[#475569] md:text-base">
            شركة رواسي العمر منظومة سعودية متكاملة تجمع بين الرصانة الاستشارية،
            الضبط الحوكمي، والقدرة التنفيذية الميدانية؛ لتجنيب شركائنا تشتت
            الموردين وضمان مشاريع تعمّر بأثرها وجودتها.
          </p>
        </div>
      </section>

      {/* Brand Philosophy: الرواسي & العمر */}
      <section className="w-full scroll-mt-24 border-b border-[#E2ECF5] bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl text-right">
            <Badge
              variant="secondary"
              className="border border-[#3488C4]/20 bg-[#F2F8FC] px-3 py-1 text-xs font-semibold text-[#2360A5]"
            >
              دلالة الاسم والمنهج
            </Badge>
            <h2 className="mt-3 text-2xl font-bold leading-snug text-[#163063] md:text-3xl">
              فلسفة «الرواسي» و«العمر»
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {/* Al-Rawasi Card */}
            <article className="flex flex-col justify-between rounded-2xl border border-[#E2ECF5] bg-white p-6 text-right transition-all duration-200 hover:border-[#3488C4] md:p-8">
              <div>
                <div className="mb-5 flex size-12 items-center justify-center rounded-xl border border-[#E2ECF5] bg-[#F2F8FC] text-[#163063]">
                  <Anchor className="size-5 text-[#2360A5]" />
                </div>
                <h3 className="text-lg font-semibold text-[#1E293B] md:text-xl">
                  «الرواسي» — الثبات والمتانة
                </h3>
                <p className="mt-3 text-[15px] font-normal leading-[1.65] text-[#475569] md:text-base">
                  تمثل الرواسي الأساس المتين الذي يُبنى عليه كل مشروع دون
                  ارتجال؛ حيث نبدأ بتأصيل الحوكمة، استيفاء التراخيص النظامية،
                  إعداد الدراسات والميزانيات المنضبطة، وبناء القواعد التي تحفظ
                  الكيان من التعثر أو المخاطر التشغيلية.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2 border-t border-[#E2ECF5] pt-5">
                {["حوكمة رصينة", "دراسات دقيقة", "استقرار تنظيمي"].map(
                  (tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="rounded-md border border-[#3488C4]/20 bg-[#F2F8FC] px-2.5 py-0.5 text-xs font-medium text-[#2360A5]"
                    >
                      {tag}
                    </Badge>
                  )
                )}
              </div>
            </article>

            {/* Al-Omar Card */}
            <article className="flex flex-col justify-between rounded-2xl border border-[#E2ECF5] bg-white p-6 text-right transition-all duration-200 hover:border-[#3488C4] md:p-8">
              <div>
                <div className="mb-5 flex size-12 items-center justify-center rounded-xl border border-[#E2ECF5] bg-[#F2F8FC] text-[#47A3B8]">
                  <Sparkles className="size-5" />
                </div>
                <h3 className="text-lg font-semibold text-[#1E293B] md:text-xl">
                  «العمر» — امتداد القيمة والأثر بعد التسليم
                </h3>
                <p className="mt-3 text-[15px] font-normal leading-[1.65] text-[#475569] md:text-base">
                  لا ينتهي دورنا عند تسليم وثيقة المشروع أو اعتماد مخرجاته؛ بل
                  يعني «العمر» أن يبقى المشروع حياً، منتجاً، ومستداماً مالياً
                  وتشغيلياً ومجتمعياً لسنوات طويلة عبر منظومات التوثيق والمتابعة
                  والتقييم وقياس العائد الاجتماعي{" "}
                  <span dir="ltr" className="inline-block whitespace-nowrap">
                    (SROI)
                  </span>
                  {"\u200F"}.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2 border-t border-[#E2ECF5] pt-5">
                {["استدامة تشغيلية", "أثر تنموي باقٍ", "حفظ وتوثيق الشواهد"].map(
                  (tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="rounded-md border border-[#3488C4]/20 bg-[#F2F8FC] px-2.5 py-0.5 text-xs font-medium text-[#2360A5]"
                    >
                      {tag}
                    </Badge>
                  )
                )}
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Strategic Partnership Trust Section */}
      <StrategicPartnershipBanner variant="about" />

      {/* Vision & Mission */}
      <section className="w-full scroll-mt-24 border-y border-[#E2ECF5] bg-[#F2F8FC]/60 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-2 lg:gap-8 lg:px-8">
          <article className="rounded-2xl border border-[#E2ECF5] bg-white p-6 text-right transition-all duration-200 hover:border-[#3488C4] md:p-8">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl border border-[#E2ECF5] bg-[#F2F8FC] text-[#2360A5]">
                <Eye className="size-5" />
              </div>
              <h3 className="text-lg font-semibold text-[#1E293B] md:text-xl">
                رؤيتنا
              </h3>
            </div>
            <p className="text-[15px] font-normal leading-[1.65] text-[#475569] md:text-base">
              أن نكون الشريك الاستشاري والتنفيذي الأكثر موثوقية في المملكة
              العربية السعودية لتمكين منظمات القطاع غير الربحي وقطاع الأعمال من
              بناء مشاريع متكاملة، عالية الحوكمة، ومستدامة الأثر وفق مستهدفات
              رؤية المملكة{" "}
              <span
                dir="ltr"
                className="inline-block whitespace-nowrap font-mono"
              >
                2030
              </span>
              {"\u200F"}.
            </p>
          </article>

          <article className="rounded-2xl border border-[#E2ECF5] bg-white p-6 text-right transition-all duration-200 hover:border-[#3488C4] md:p-8">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl border border-[#E2ECF5] bg-[#F2F8FC] text-[#2360A5]">
                <Target className="size-5" />
              </div>
              <h3 className="text-lg font-semibold text-[#1E293B] md:text-xl">
                رسالتنا
              </h3>
            </div>
            <p className="text-[15px] font-normal leading-[1.65] text-[#475569] md:text-base">
              توحيد رحلة المشروع من صياغة الفكرة وإعداد الدراسات والميزانيات إلى
              إدارة التوثيق والمتابعة والتقييم والإغلاق المعتمد تحت مظلة قيادية
              واحدة، وبوضوح تعاقدي ومعياري يرفع كفاءة الإنفاق ويعظّم العائد
              المؤسسي والمجتمعي.
            </p>
          </article>
        </div>
      </section>

      {/* The 3 Execution Pillars */}
      <section className="w-full scroll-mt-24 border-b border-[#E2ECF5] bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl text-right">
            <Badge
              variant="secondary"
              className="border border-[#3488C4]/20 bg-[#F2F8FC] px-3 py-1 text-xs font-semibold text-[#2360A5]"
            >
              كيف نحقق الوعد؟
            </Badge>
            <h2 className="mt-3 text-2xl font-bold leading-snug text-[#163063] md:text-3xl">
              ركائز التنفيذ الثلاث في رواسي العمر
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
            {EXECUTION_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.num}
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
                        {pillar.num}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-[#1E293B] md:text-xl">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] font-normal leading-[1.65] text-[#475569] md:text-base">
                      {pillar.desc}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Pledge: ميثاق رواسي العمر */}
      <section className="w-full scroll-mt-24 bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#E2ECF5] bg-[#F2F8FC]/60 p-6 md:p-10 lg:p-12">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="space-y-4 text-right lg:col-span-8">
                <Badge
                  variant="secondary"
                  className="gap-1.5 border border-[#3488C4]/20 bg-[#F2F8FC] px-3 py-1 text-xs font-semibold text-[#2360A5]"
                >
                  <ShieldCheck className="size-3.5 text-[#2360A5]" />
                  ميثاق رواسي العمر
                </Badge>
                <h2 className="text-2xl font-bold leading-snug text-[#163063] md:text-3xl">
                  التزامنا الأخلاقي والمهني أمام كل شريك
                </h2>
                <Separator className="bg-[#E2ECF5]" />
                <div className="grid grid-cols-1 gap-4 pt-1 sm:grid-cols-2">
                  {PLEDGE_ITEMS.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 text-[15px] leading-[1.65] text-[#475569]"
                    >
                      <CheckCircle2 className="mt-1 size-4 shrink-0 text-[#47A3B8]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-4">
                <Button
                  asChild
                  size="xl"
                  className="w-full justify-center bg-[#163063] text-white hover:bg-[#2360A5]"
                >
                  <Link href="/start-project">
                    <span>ابدأ مشروعك</span>
                    <ArrowLeft className="size-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="xl"
                  className="w-full justify-center border-[#CBD5E1] bg-white text-[#163063] hover:bg-[#F2F8FC]"
                >
                  <Link href="/sectors">استكشف خدماتنا</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
