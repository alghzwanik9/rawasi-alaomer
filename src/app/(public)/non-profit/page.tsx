import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import {
  HeartHandshake,
  BookOpen,
  ShieldCheck,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  Landmark,
} from "lucide-react";
import { NON_PROFIT_TRACKS } from "@/data/siteContent";
import { StrategicPartnershipBanner } from "@/components/public/StrategicPartnershipBanner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "بوابة القطاع غير الربحي والأوقاف | تمكين الجمعيات - رواسي العمر",
  description:
    "حلول استشارية وتنفيذية متكاملة للجمعيات الأهلية والأوقاف والجهات المانحة في المملكة بالشراكة مع حاضنة الجمعيات لتنمية المنظمات غير الربحية.",
};

export default function NonProfitPortalPage() {
  return (
    <div dir="rtl" className="w-full bg-white">
      {/* Hero */}
      <section className="w-full scroll-mt-24 border-b border-[#E2ECF5] bg-[#F2F8FC]/60 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <Badge
            variant="secondary"
            className="mb-6 gap-2 border border-[#3488C4]/20 bg-[#F2F8FC] px-3.5 py-1 text-xs font-semibold text-[#2360A5]"
          >
            <HeartHandshake className="size-3.5 text-[#47A3B8]" />
            تمكين الجمعيات الأهلية والأوقاف والجهات المانحة
          </Badge>

          <h1 className="mx-auto max-w-3xl text-3xl font-bold leading-[1.25] tracking-tight text-[#163063] md:text-[42px]">
            بوابة القطاع غير الربحي والوقفي
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-[15px] font-normal leading-[1.65] text-[#475569] md:text-base">
            شراكة مؤسسية شاملة تنقل الجمعيات والأوقاف من التحديات الإجرائية
            المتكررة إلى الحوكمة الرصينة، الاستدامة المالية، وتنفيذ المبادرات
            والمشاريع بأعلى المعايير المعتمدة في المملكة العربية السعودية.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button
              asChild
              size="xl"
              className="bg-[#163063] text-white hover:bg-[#2360A5]"
            >
              <Link href="/start-project?service=association-services&entity=charity">
                <span>اطلب استشارة لجمعيتك أو وقفك</span>
                <ArrowLeft className="size-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="xl"
              className="border-[#CBD5E1] bg-white text-[#163063] hover:bg-[#F2F8FC]"
            >
              <Link href="/marjea">
                <BookOpen className="size-4 text-[#2360A5]" />
                <span>تصفح مرجع الجمعيات</span>
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Strategic Partnership Trust Banner */}
      <StrategicPartnershipBanner variant="portal" />

      {/* Prominent Banner linking to /marjea */}
      <section className="w-full scroll-mt-24 border-y border-[#E2ECF5] bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-[#E2ECF5] bg-[#F2F8FC]/60 p-6 md:p-10 lg:flex-row lg:items-center">
            <div className="space-y-3 text-right">
              <Badge
                variant="secondary"
                className="gap-1.5 border border-[#3488C4]/20 bg-[#F2F8FC] px-3 py-1 text-xs font-semibold text-[#2360A5]"
              >
                <Sparkles className="size-3.5 text-[#47A3B8]" />
                منصة معرفية مفتوحة للقطاع الثالث
              </Badge>
              <h2 className="text-2xl font-bold leading-snug text-[#163063] md:text-3xl">
                مرجع الجمعيات: من السؤال المتكرر... إلى المعرفة المستدامة
              </h2>
              <p className="max-w-2xl text-[15px] font-normal leading-[1.65] text-[#475569] md:text-base">
                أدلة إجرائية محدثة خطوة بخطوة (عقد الجمعية العمومية، التأسيس،
                انتخابات المجالس، فتح الحسابات البنكية، منصة إحسان، وتراخيص جمع
                التبرعات) مع نماذج جاهزة للتحميل.
              </p>
            </div>

            <div className="w-full shrink-0 lg:w-auto">
              <Button
                asChild
                size="xl"
                className="w-full bg-[#163063] text-white hover:bg-[#2360A5] lg:w-auto"
              >
                <Link href="/marjea">
                  <BookOpen className="size-4" />
                  <span>الدخول إلى مرجع الجمعيات</span>
                  <ArrowLeft className="size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* The 6 Integrated Tracks */}
      <section className="w-full scroll-mt-24 border-b border-[#E2ECF5] bg-[#F2F8FC]/60 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl text-right">
            <Badge
              variant="secondary"
              className="border border-[#3488C4]/20 bg-[#F2F8FC] px-3 py-1 text-xs font-semibold text-[#2360A5]"
            >
              منهجية التمكين الشاملة
            </Badge>
            <h2 className="mt-3 text-2xl font-bold leading-snug text-[#163063] md:text-3xl">
              المسارات الستة المتكاملة للجمعيات والأوقاف
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {NON_PROFIT_TRACKS.map((track) => (
              <article
                key={track.num}
                className="flex flex-col justify-between rounded-2xl border border-[#E2ECF5] bg-white p-6 text-right transition-all duration-200 hover:border-[#3488C4] md:p-8"
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <span
                      dir="ltr"
                      className="inline-flex size-10 items-center justify-center whitespace-nowrap rounded-xl border border-[#3488C4]/20 bg-[#F2F8FC] font-mono text-xs font-bold text-[#2360A5] tabular-nums"
                    >
                      {track.num}
                    </span>
                    <ShieldCheck className="size-5 text-[#47A3B8]" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#1E293B] md:text-xl">
                    {track.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] font-normal leading-[1.65] text-[#475569] md:text-base">
                    {track.desc}
                  </p>
                </div>

                <div className="mt-6">
                  <Separator className="mb-4 bg-[#E2ECF5]" />
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <Link
                      href={track.linkToMarjea}
                      className="font-semibold text-[#2360A5] transition-colors hover:text-[#163063]"
                    >
                      الإجراء في المرجع
                    </Link>
                    <Link
                      href="/start-project?service=association-services&entity=charity"
                      className="inline-flex items-center gap-1 font-semibold text-[#163063] transition-colors hover:text-[#2360A5]"
                    >
                      <span>اطلب الخدمة</span>
                      <ArrowLeft className="size-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Awqaf & Donors Alignment */}
      <section className="w-full scroll-mt-24 bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-[#E2ECF5] bg-white p-6 text-right md:p-8 lg:grid-cols-12 lg:p-10">
            <div className="space-y-4 lg:col-span-8">
              <Badge
                variant="secondary"
                className="gap-1.5 border border-[#3488C4]/20 bg-[#F2F8FC] px-3 py-1 text-xs font-semibold text-[#2360A5]"
              >
                <Landmark className="size-3.5 text-[#2360A5]" />
                خدمات الأوقاف والجهات المانحة
              </Badge>
              <h2 className="text-2xl font-bold leading-snug text-[#163063] md:text-3xl">
                من تأسيس الوقف وإدارة دراساته إلى توجيه ريعه للأثر
              </h2>
              <p className="text-[15px] font-normal leading-[1.65] text-[#475569] md:text-base">
                نربط بين إعداد الدراسات والميزانيات المنضبطة وإدارة فرص التوثيق
                والمتابعة والتقييم لضمان تشغيل الأعيان الوقفية وصرف ريعها وفق
                مؤشرات أثر معتمدة تحقق شروط الواقفين والجهات المانحة.
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2.5 pt-1">
                {[
                  "حوكمة مجالس النظارة",
                  "دراسات الجدوى والميزانيات",
                  "تقارير شفافية للمانحين",
                  "قياس العائد الاجتماعي (SROI)",
                ].map((pt) => (
                  <span
                    key={pt}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#1E293B]"
                  >
                    <CheckCircle2 className="size-4 shrink-0 text-[#47A3B8]" />
                    <span>{pt}</span>
                  </span>
                ))}
              </div>
            </div>
            <div className="flex justify-start lg:col-span-4 lg:justify-end">
              <Button
                asChild
                size="xl"
                className="w-full bg-[#163063] text-white hover:bg-[#2360A5] lg:w-auto"
              >
                <Link href="/start-project?service=association-services&entity=waqf">
                  <span>تأهيل مشروع وقفي أو مانح</span>
                  <ArrowLeft className="size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
