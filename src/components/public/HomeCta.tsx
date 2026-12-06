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
      className="relative w-full scroll-mt-24 overflow-hidden bg-gradient-to-bl from-[#163063] via-[#132B59] to-[#0F244D] py-14 text-center text-white sm:py-16 md:py-24"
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
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 w-full opacity-20 md:h-40"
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
        <div className="mx-auto max-w-2xl">
            <Badge
              variant="secondary"
              className="gap-2 border border-[#47A3B8]/35 bg-[#47A3B8]/15 px-3.5 py-1 text-xs font-semibold text-[#E2ECF5]"
            >
              <span className="size-1.5 rounded-full bg-[#47A3B8]" />
              ابدأ خطوتك الأولى بثقة
            </Badge>

            <h2 className="mt-4 text-2xl font-bold leading-snug text-white sm:text-3xl md:text-[34px]">
              هل أنت مستعد لبدء مشروعك القادم بثقة واستدامة؟
            </h2>

            <p className="mt-3 text-[15px] font-normal leading-[1.65] text-[#E2ECF5]/90 md:text-base">
              فريق استشاري وتنفيذي متخصص جاهز للجلوس معك، دراسة احتياجاتك،
              وصياغة خطة عمل متكاملة تقود مشروعك إلى النجاح المؤسسي المشهود.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                asChild
                size="xl"
                className="bg-white font-semibold text-[#163063] hover:bg-[#F2F8FC] focus-visible:ring-2 focus-visible:ring-[#47A3B8]"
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
                className="border-white/25 bg-white/10 font-semibold text-white backdrop-blur-xs hover:border-white/40 hover:bg-white/15 hover:text-white focus-visible:ring-2 focus-visible:ring-[#47A3B8]"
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

            {/* Trust & Direct Executive Phone Strip */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 border-t border-white/15 pt-6 text-xs text-[#E2ECF5]/85 sm:mt-8 sm:text-sm">
              <a
                href={OFFICIAL_CONTACT.telUrl}
                className="inline-flex items-center gap-1.5 font-medium text-white transition-colors hover:text-[#47A3B8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#47A3B8] rounded"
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
      </div>
    </section>
  );
}

export default HomeCta;
