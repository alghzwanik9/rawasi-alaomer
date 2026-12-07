import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Layers,
  CheckCircle2,
  ShieldCheck,
  Handshake,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { DEFAULT_SITE_CMS_CONFIG, HeroCmsConfig } from "@/data/siteCms";

const TRUST_SIGNALS = [
  { icon: CheckCircle2, label: "ترخيص واعتماد رسمي" },
  { icon: ShieldCheck, label: "مواءمة تامة لرؤية 2030" },
  { icon: Handshake, label: "شراكات استراتيجية رصينة" },
];

export function HomeHero({
  cms = DEFAULT_SITE_CMS_CONFIG.hero,
}: {
  cms?: HeroCmsConfig;
}) {
  const isLocalAsset = cms.imageUrl.startsWith("/");

  return (
    <section
      dir="rtl"
      className="relative w-full scroll-mt-24 bg-white py-10 sm:py-14 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Column */}
          <div className="flex flex-col items-start text-right lg:col-span-7">
            <Badge
              variant="secondary"
              className="mb-4 gap-2 border border-[#47A3B8]/30 bg-[#F2F8FC] px-3.5 py-1 text-xs font-semibold text-[#163063] md:mb-6"
            >
              <span className="size-1.5 rounded-full bg-[#47A3B8]" />
              {cms.badgeText}
            </Badge>

            <h1 className="text-3xl font-bold leading-[1.25] tracking-tight text-[#163063] sm:text-4xl md:text-[42px]">
              {cms.titleLine1}{" "}
              <span className="text-[#2360A5]">
                {cms.titleLine2Prefix}{" "}
                <span className="relative inline-block text-[#163063]">
                  <span className="relative z-10 text-[#2360A5]">
                    {cms.highlightWord}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0.5 h-2 rounded-full bg-[#47A3B8]/20"
                  />
                </span>
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-[15px] font-normal leading-[1.65] text-[#475569] md:mt-5 md:text-base">
              {cms.subtitle}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-6 flex w-full flex-wrap items-center gap-3 sm:w-auto md:mt-8">
              <Button
                asChild
                size="xl"
                className="w-full bg-[#163063] text-white hover:bg-[#2360A5] sm:w-auto"
              >
                <Link href="/start-project">
                  <span>{cms.primaryCtaLabel}</span>
                  <ArrowLeft className="size-4" />
                </Link>
              </Button>

              <Button
                asChild
                variant="outline"
                size="xl"
                className="w-full border-[#CBD5E1] bg-white text-[#163063] hover:border-[#47A3B8] hover:bg-[#F2F8FC] sm:w-auto"
              >
                <a href="#sectors">
                  <Layers className="size-4 text-[#47A3B8]" />
                  <span>{cms.secondaryCtaLabel}</span>
                </a>
              </Button>
            </div>

            <Separator className="my-6 max-w-2xl bg-[#E2ECF5] md:my-8" />

            {/* Clean Hairline Trust Strip */}
            <div className="grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
              {TRUST_SIGNALS.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 text-sm font-medium text-[#475569]"
                >
                  <Icon className="size-4 shrink-0 text-[#47A3B8]" />
                  <span>
                    {label.includes("2030") ? (
                      <>
                        مواءمة تامة لرؤية{" "}
                        <span
                          dir="ltr"
                          className="inline-block whitespace-nowrap font-mono font-semibold text-[#163063]"
                        >
                          2030
                        </span>
                      </>
                    ) : (
                      label
                    )}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Architectural Editorial Visual */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-[#E2ECF5] bg-[#F2F8FC]">
              <div className="relative aspect-[4/4.3] w-full sm:aspect-[4/5]">
                {isLocalAsset ? (
                  <Image
                    src={cms.imageUrl}
                    alt="العمارة المؤسسية الحديثة ومراكز التنفيذ لرواسي العمر في الرياض"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={cms.imageUrl}
                    alt="العمارة المؤسسية الحديثة ومراكز التنفيذ لرواسي العمر في الرياض"
                    className="size-full object-cover"
                  />
                )}
              </div>

              {/* Minimal Floating Spec Caption */}
              <div className="absolute inset-x-3 bottom-3 rounded-xl border border-[#E2ECF5] bg-white/95 p-3.5 backdrop-blur-sm sm:inset-x-4 sm:bottom-4 sm:p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-[#2360A5]">
                      {cms.captionLabel}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#1E293B]">
                      {cms.captionTitle}
                    </p>
                  </div>
                  <Badge
                    variant="secondary"
                    className="shrink-0 border border-[#47A3B8]/30 bg-[#47A3B8]/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#163063]"
                  >
                    <span dir="ltr" className="inline-block whitespace-nowrap">
                      2030
                    </span>
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeHero;
