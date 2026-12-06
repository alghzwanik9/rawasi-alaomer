import React from "react";
import Link from "next/link";
import { ArrowLeft, Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function HomeCta() {
  return (
    <section
      dir="rtl"
      className="w-full scroll-mt-24 bg-white py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#E2ECF5] bg-[#F2F8FC]/60 p-6 text-center sm:p-10 md:p-14">
          <div className="mx-auto max-w-2xl">
            <Badge
              variant="secondary"
              className="border border-[#3488C4]/20 bg-[#F2F8FC] px-3.5 py-1 text-xs font-semibold text-[#2360A5]"
            >
              ابدأ خطوتك الأولى بثقة
            </Badge>

            <h2 className="mt-4 text-2xl font-bold leading-snug text-[#163063] md:text-3xl">
              هل أنت مستعد لبدء مشروعك القادم بثقة واستدامة؟
            </h2>

            <p className="mt-3 text-[15px] font-normal leading-[1.65] text-[#475569] md:text-base">
              فريق استشاري وتنفيذي متخصص جاهز للجلوس معك، دراسة احتياجاتك،
              وصياغة خطة عمل متكاملة تقود مشروعك إلى النجاح المؤسسي المشهود.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button
                asChild
                size="xl"
                className="bg-[#163063] text-white hover:bg-[#2360A5]"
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
                className="border-[#CBD5E1] bg-white text-[#163063] hover:bg-[#F2F8FC]"
              >
                <a href="tel:+966538881885">
                  <Phone className="size-4 text-[#2360A5]" />
                  <span
                    dir="ltr"
                    className="inline-block whitespace-nowrap font-mono font-semibold tabular-nums"
                  >
                    +966 53 888 1885
                  </span>
                </a>
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#475569] sm:text-sm">
              <span>استشارات أولية متخصصة</span>
              <span aria-hidden="true">•</span>
              <span>
                اتفاقيات مستوى خدمة صارمة{" "}
                <span dir="ltr" className="inline-block whitespace-nowrap">
                  (SLA)
                </span>
              </span>
              <span aria-hidden="true">•</span>
              <span>تغطية شاملة لكافة مناطق المملكة</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeCta;
