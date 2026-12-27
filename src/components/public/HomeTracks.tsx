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
    badge: "التكامل مع حاضنة الجمعيات",
    title: "مسار التمكين التقني والتشغيلي للجمعيات",
    description:
      "تتولى حاضنة الجمعيات التأسيس والتأهيل وبناء الأساس وصياغة الاحتياج، وتتولى رواسي العمر تنفيذ الحلول التقنية ودعم وتنفيذ المشاريع والتمكين التشغيلي.",
    icon: HeartHandshake,
    href: "/non-profit",
    cta: "استكشف التكامل مع حاضنة الجمعيات",
    points: [
      "استلام الاحتياج المؤهل وتحويله إلى حلول تقنية وتنفيذية عملية",
      "تجهيز البنية الرقمية والمنصات الإلكترونية الداعمة لبرامج الجمعية",
      "التمكين التشغيلي لفرق المشاريع والبرامج المجتمعية",
      "بناء لوحات متابعة البرامج وتقارير قياس الأثر المستدام",
    ],
  },
  {
    id: "executive-tech",
    badge: "الشريك الاستراتيجي والتنفيذي والتقني",
    title: "مسار الحلول التقنية وتنفيذ المشاريع والمعززات",
    description:
      "شريك تنفيذي وتقني يقود هندسة المنصات الرقمية وقيادة المبادرات والمشاريع وبناء المعززات المستقبلية للجهات المانحة والأوقاف والقطاع الخاص.",
    icon: Building2,
    href: "/sectors",
    cta: "استكشف ركائز التنفيذ الأربع",
    points: [
      "تنفيذ الحلول التقنية والتحول الرقمي وأتمتة مسارات العمل",
      "دعم وتنفيذ المشاريع والمبادرات وتحويلها من خطط إلى واقع ملموس",
      "التطوير وبناء المعززات والممكنات المستقبلية الرقمية والمعرفية",
      "قياس الأثر والعائد الاجتماعي على الاستثمار لضمان استدامة القيمة",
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
