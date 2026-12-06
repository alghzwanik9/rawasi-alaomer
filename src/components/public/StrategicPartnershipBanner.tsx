import React from "react";
import Link from "next/link";
import { Handshake, ShieldCheck, ArrowLeft } from "lucide-react";
import { STRATEGIC_PARTNERSHIP } from "@/data/siteContent";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

interface StrategicPartnershipBannerProps {
  variant?: "home" | "portal" | "about" | "compact";
  className?: string;
}

export function StrategicPartnershipBanner({
  variant = "home",
  className = "",
}: StrategicPartnershipBannerProps) {
  return (
    <section
      dir="rtl"
      aria-label="الشراكة الاستراتيجية الرسمية"
      className={cn(
        "w-full scroll-mt-24 bg-white",
        variant === "compact"
          ? "py-10 sm:py-12 md:py-16"
          : "py-12 sm:py-16 md:py-20",
        className
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-[#E2ECF5] bg-white">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Primary Partner Details */}
            <div className="p-5 text-right md:p-8 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2">
                <Badge
                  variant="secondary"
                  className="gap-1.5 border border-[#3488C4]/20 bg-[#F2F8FC] px-3 py-1 text-xs font-semibold text-[#2360A5]"
                >
                  <Handshake className="size-3.5 text-[#2360A5]" />
                  شراكة استراتيجية معتمدة
                </Badge>
                <Badge
                  variant="secondary"
                  className="border border-[#3488C4]/20 bg-[#F2F8FC] px-3 py-1 text-xs font-medium text-[#2360A5]"
                >
                  {STRATEGIC_PARTNERSHIP.tagline}
                </Badge>
              </div>

              <h2 className="mt-3.5 text-xl font-bold leading-snug text-[#163063] sm:text-2xl md:mt-4 md:text-3xl">
                {STRATEGIC_PARTNERSHIP.fullBadge}
              </h2>

              <p className="mt-2.5 max-w-2xl text-[15px] font-normal leading-[1.65] text-[#475569] md:mt-3 md:text-base">
                {STRATEGIC_PARTNERSHIP.summary}
              </p>

              <Separator className="my-5 bg-[#E2ECF5] md:my-6" />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
                {STRATEGIC_PARTNERSHIP.pillars.map((pillar, idx) => (
                  <div key={pillar.title} className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span
                        dir="ltr"
                        className="inline-block whitespace-nowrap font-mono text-xs font-semibold text-[#3488C4] tabular-nums"
                      >
                        0{idx + 1}
                      </span>
                      <h3 className="text-base font-semibold text-[#1E293B] md:text-lg">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-sm font-normal leading-[1.65] text-[#475569] md:text-[15px]">
                      {pillar.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Panel */}
            <div className="flex flex-col justify-between gap-5 border-t border-[#E2ECF5] bg-[#F2F8FC]/60 p-5 text-right md:gap-6 md:p-8 lg:col-span-4 lg:border-s lg:border-t-0">
              <div className="space-y-3">
                <div className="flex size-11 items-center justify-center rounded-xl border border-[#E2ECF5] bg-white text-[#2360A5]">
                  <ShieldCheck className="size-5" />
                </div>
                <h3 className="text-lg font-semibold text-[#1E293B] md:text-xl">
                  تمكين مؤسسي متكامل للجمعيات
                </h3>
                <p className="text-[15px] font-normal leading-[1.65] text-[#475569] md:text-base">
                  نرافق الجمعيات والأوقاف عبر حلول التأسيس، الحوكمة، دراسات
                  المشاريع، وإعداد ملفات المانحين المعتمدة.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <Button
                  asChild
                  size="lg"
                  className="w-full justify-center gap-2 bg-[#163063] text-white hover:bg-[#2360A5]"
                >
                  <Link href="/start-project?service=association-services&entity=charity">
                    <span>اطلب استشارة لجمعيتك</span>
                    <ArrowLeft className="size-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="w-full justify-center border-[#CBD5E1] bg-white text-[#163063] hover:bg-[#F2F8FC]"
                >
                  <Link href="/sectors/association-services">
                    تفاصيل خدمات الجمعيات
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default StrategicPartnershipBanner;
