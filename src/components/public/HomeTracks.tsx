import React from "react";
import Link from "next/link";
import {
  HeartHandshake,
  Building2,
  Check,
  ArrowLeft,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const TRACKS = [
  {
    id: "non-profit",
    badge: "المؤسسات الأهلية والأوقاف",
    title: "بوابة القطاع غير الربحي والوقفي",
    description:
      "شريككم الاستراتيجي لتأسيس الجمعيات والمؤسسات الأهلية والأوقاف، وتطوير الأنظمة وحوكمتها التشغيلية، وصياغة المبادرات المجتمعية ذات الأثر التنموي الباقي.",
    icon: HeartHandshake,
    href: "/non-profit",
    cta: "استكشف خدمات القطاع غير الربحي",
    points: [
      "التأسيس واستخراج التراخيص النظامية من الجهات الرسمية",
      "بناء الاستراتيجيات المؤسسية وإعداد الأدلة واللوائح المنظمة",
      "تطبيق معايير الحوكمة والامتثال للوائح المركز الوطني",
      "تجهيز وتشغيل المبادرات الوقفية والمشاريع التنموية الكبرى",
    ],
  },
  {
    id: "commercial",
    badge: "قطاع الأعمال والمطورين",
    title: "بوابة الأعمال والمطورين والمستثمرين",
    description:
      "حلول استشارية وتنفيذية متقدمة في تصميم المشاريع، دراسات الجدوى والميزانيات، المتابعة والتقييم، وإدارة المخرجات بجودة قياسية وانضباط تشغيلي.",
    icon: Building2,
    href: "/sectors",
    cta: "استكشف حلول الأعمال والمستثمرين",
    points: [
      "إعداد وتصميم المشاريع وبناء وثائق المانحين والشركاء",
      "إعداد دراسات الاحتياج والجدوى وبناء الميزانيات التقديرية",
      "المتابعة والتقييم (M&E) وقياس مؤشرات الأداء والأثر SROI",
      "إغلاق المشاريع وتسوية المخرجات وإدارة فرص التوثيق المحوكمة",
    ],
  },
];

export function HomeTracks() {
  return (
    <section
      dir="rtl"
      className="w-full scroll-mt-24 bg-white py-12 sm:py-16 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8 max-w-2xl text-right md:mb-12">
          <Badge
            variant="secondary"
            className="border border-[#3488C4]/20 bg-[#F2F8FC] px-3 py-1 text-xs font-semibold text-[#2360A5]"
          >
            مسارات الخدمة الرئيسية
          </Badge>
          <h2 className="mt-3 text-2xl font-bold leading-snug text-[#163063] md:text-3xl">
            وجهتان متكاملتان تلبيان تطلعات شركاء النجاح
          </h2>
          <p className="mt-2.5 text-[15px] font-normal leading-[1.65] text-[#475569] md:mt-3 md:text-base">
            صممت رواسي العمر مساراتها لتقديم حلول تنفيذية دقيقة تلائم الاحتياجات
            المؤسسية للجهات غير الربحية والأهداف التوسعية للشركات الاستثمارية.
          </p>
        </div>

        {/* Balanced Symmetrical Dual-Track Grid */}
        <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:gap-8">
          {TRACKS.map((track) => {
            const Icon = track.icon;
            return (
              <article
                key={track.id}
                className="flex h-full flex-col justify-between rounded-2xl border border-[#E2ECF5] bg-white p-5 text-right transition-all duration-200 hover:border-[#3488C4] hover:shadow-xs md:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex size-10 items-center justify-center rounded-xl border border-[#E2ECF5] bg-[#F2F8FC] text-[#2360A5] md:size-11">
                      <Icon className="size-5" />
                    </div>
                    <Badge
                      variant="secondary"
                      className="border border-[#3488C4]/20 bg-[#F2F8FC] px-3 py-1 text-xs font-semibold text-[#2360A5]"
                    >
                      {track.badge}
                    </Badge>
                  </div>

                  <div className="mt-4 space-y-2 md:mt-5">
                    <h3 className="text-lg font-semibold text-[#1E293B] md:text-xl">
                      {track.title}
                    </h3>
                    <p className="text-[15px] font-normal leading-[1.65] text-[#475569] md:text-base">
                      {track.description}
                    </p>
                  </div>

                  <Separator className="my-5 bg-[#E2ECF5] md:my-6" />

                  <ul className="space-y-2.5 md:space-y-3">
                    {track.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm font-normal leading-[1.65] text-[#475569] md:text-base"
                      >
                        <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full border border-[#3488C4]/20 bg-[#F2F8FC] text-[#2360A5]">
                          <Check className="size-3" />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[#E2ECF5] pt-4 md:mt-8 md:pt-5">
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="w-full justify-between border-[#CBD5E1] bg-white font-semibold text-[#163063] transition-colors hover:border-[#163063] hover:bg-[#163063] hover:text-white"
                  >
                    <Link href={track.href}>
                      <span>{track.cta}</span>
                      <ArrowLeft className="size-4" />
                    </Link>
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default HomeTracks;
