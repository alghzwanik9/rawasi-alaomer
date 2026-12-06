import React from "react";
import Link from "next/link";
import { ArrowLeft, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HomeCta() {
  return (
    <section className="w-full bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl bg-primary px-6 py-12 text-center text-primary-foreground sm:px-12 sm:py-16 lg:px-16">
          <div className="mx-auto max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-brand-teal">
              ابدأ خطوتك الأولى بثقة
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              هل أنت مستعد لبدء مشروعك القادم بثقة واستدامة؟
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/80">
              فريق استشاري وتنفيذي متخصص جاهز للجلوس معك، دراسة احتياجاتك،
              وصياغة خطة عمل متكاملة تقود مشروعك إلى النجاح المؤسسي المشهود.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button
                asChild
                size="xl"
                className="bg-white text-primary hover:bg-white/90"
              >
                <Link href="/start-project">
                  <span>ابدأ مشروعك الآن</span>
                  <ArrowLeft className="size-4" />
                </Link>
              </Button>

              <Button
                asChild
                variant="outline"
                size="xl"
                className="border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white"
              >
                <a href="tel:+966538881885">
                  <Phone className="size-4" />
                  <span dir="ltr" className="tabular-nums font-semibold">
                    +966 53 888 1885
                  </span>
                </a>
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/70 sm:text-sm">
              <span>استشارات أولية متخصصة</span>
              <span aria-hidden="true">•</span>
              <span>اتفاقيات مستوى خدمة صارمة (SLA)</span>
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
