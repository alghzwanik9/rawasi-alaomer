import React from "react";
import Link from "next/link";
import { ArrowLeft, MessageCircle, Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { OFFICIAL_CONTACT } from "@/lib/constants";

const WHATSAPP_INQUIRY_TEXT =
  "السلام عليكم، أرغب في الاستفسار عن خدمات رواسي العمر";

export function HomeCta() {
  return (
    <section
      dir="rtl"
      className="relative w-full scroll-mt-24 overflow-hidden bg-gradient-to-bl from-[#163063] via-[#132B59] to-[#0F244D] py-8 text-white sm:py-10 md:py-12"
    >
      {/* Subtle Architectural Grid & Horizon Arc Overlay */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full opacity-[0.07]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="rawasi-cta-grid"
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#rawasi-cta-grid)" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 220"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full opacity-20 md:h-24"
      >
        <path
          d="M0 190 C 320 70, 880 70, 1200 190"
          stroke="#47A3B8"
          strokeWidth="1.5"
        />
        <path
          d="M0 212 C 360 110, 840 110, 1200 212"
          stroke="#3488C4"
          strokeWidth="1"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 text-center lg:flex-row lg:text-right">
          <div className="max-w-2xl">
            <Badge
              variant="secondary"
              className="gap-2 border border-[#47A3B8]/35 bg-[#47A3B8]/15 px-3 py-0.5 text-xs font-semibold text-[#E2ECF5]"
            >
              <span className="size-1.5 rounded-full bg-[#47A3B8]" />
              ابدأ خطوتك الأولى بثقة
            </Badge>

            <h2 className="mt-2.5 text-xl font-bold leading-snug text-white sm:text-2xl md:text-[28px]">
              هل أنت مستعد لبدء مشروعك القادم بثقة واستدامة؟
            </h2>

            <p className="mt-2 text-sm font-normal leading-[1.6] text-[#E2ECF5]/90 sm:text-[15px]">
              فريق استشاري وتنفيذي متخصص جاهز لدراسة احتياجاتك وصياغة خطة عمل متكاملة تقود مشروعك للنجاح المؤسسي.
            </p>
          </div>

          {/* Primary & Secondary CTAs */}
          <div className="flex w-full shrink-0 flex-col items-stretch gap-2.5 sm:w-auto sm:flex-row sm:items-center">
            <Button
              asChild
              size="lg"
              className="bg-white px-6 font-semibold text-[#163063] hover:bg-[#F2F8FC] focus-visible:ring-2 focus-visible:ring-[#47A3B8]"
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
              className="border-white/25 bg-white/10 px-5 font-semibold text-white backdrop-blur-xs hover:border-white/40 hover:bg-white/15 hover:text-white focus-visible:ring-2 focus-visible:ring-[#47A3B8]"
            >
              <a
                href={OFFICIAL_CONTACT.getWhatsappUrl(WHATSAPP_INQUIRY_TEXT)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="size-4 text-[#47A3B8]" />
                <span>تواصل عبر واتساب</span>
              </a>
            </Button>
          </div>
        </div>

        {/* Compact Trust & Direct Executive Phone Strip */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-white/15 pt-3.5 text-xs text-[#E2ECF5]/85 lg:justify-start">
          <a
            href={OFFICIAL_CONTACT.telUrl}
            className="inline-flex items-center gap-1.5 rounded font-medium text-white transition-colors hover:text-[#47A3B8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#47A3B8]"
          >
            <Phone className="size-3.5 text-[#47A3B8]" />
            <span
              dir="ltr"
              className="inline-block whitespace-nowrap font-mono font-semibold tabular-nums"
            >
              {OFFICIAL_CONTACT.display}
            </span>
          </a>
          <span aria-hidden="true" className="text-white/30">
            •
          </span>
          <span>استشارات أولية متخصصة</span>
          <span aria-hidden="true" className="text-white/30">
            •
          </span>
          <span>
            اتفاقيات مستوى خدمة صارمة{" "}
            <span
              dir="ltr"
              className="inline-block whitespace-nowrap font-mono text-white"
            >
              (SLA)
            </span>
          </span>
          <span aria-hidden="true" className="text-white/30">
            •
          </span>
          <span>تغطية شاملة لكافة مناطق المملكة</span>
        </div>
      </div>
    </section>
  );
}

export default HomeCta;
