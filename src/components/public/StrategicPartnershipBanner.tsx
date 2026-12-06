import React from "react";
import Link from "next/link";
import { Handshake, ShieldCheck, ArrowLeft } from "lucide-react";
import { STRATEGIC_PARTNERSHIP } from "@/data/siteContent";
import { Card, CardContent } from "@/components/ui/card";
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
      aria-label="الشراكة الاستراتيجية الرسمية"
      className={cn(
        "w-full bg-background",
        variant === "compact" ? "py-10 sm:py-12" : "py-14 sm:py-20",
        className
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Card className="overflow-hidden border border-border bg-card py-0 ring-0">
          <CardContent className="p-0">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Primary Partner Details */}
              <div className="p-6 text-right sm:p-10 lg:col-span-8">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge
                    variant="secondary"
                    className="gap-1.5 border border-border px-3 py-1 text-xs font-semibold text-primary"
                  >
                    <Handshake className="size-3.5 text-brand-blue" />
                    شراكة استراتيجية معتمدة
                  </Badge>
                  <Badge
                    variant="outline"
                    className="px-3 py-1 text-xs font-semibold text-brand-teal"
                  >
                    {STRATEGIC_PARTNERSHIP.tagline}
                  </Badge>
                </div>

                <h2 className="mt-5 text-2xl font-bold leading-snug tracking-tight text-primary sm:text-3xl">
                  {STRATEGIC_PARTNERSHIP.fullBadge}
                </h2>

                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {STRATEGIC_PARTNERSHIP.summary}
                </p>

                <Separator className="my-6" />

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                  {STRATEGIC_PARTNERSHIP.pillars.map((pillar, idx) => (
                    <div key={pillar.title} className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-brand-sky tabular-nums">
                          0{idx + 1}
                        </span>
                        <h3 className="text-sm font-bold text-primary">
                          {pillar.title}
                        </h3>
                      </div>
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {pillar.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Panel */}
              <div className="flex flex-col justify-between gap-6 border-t border-border bg-secondary/50 p-6 text-right sm:p-10 lg:col-span-4 lg:border-s lg:border-t-0">
                <div className="space-y-3">
                  <div className="flex size-11 items-center justify-center rounded-xl border border-border bg-background text-brand-blue">
                    <ShieldCheck className="size-5" />
                  </div>
                  <h3 className="text-lg font-bold text-primary">
                    تمكين مؤسسي متكامل للجمعيات
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    نرافق الجمعيات والأوقاف عبر حلول التأسيس، الحوكمة، دراسات
                    المشاريع، وإعداد ملفات المانحين المعتمدة.
                  </p>
                </div>

                <div className="flex flex-col gap-2.5">
                  <Button asChild size="lg" className="w-full justify-center gap-2">
                    <Link href="/start-project?service=association-services&entity=charity">
                      <span>اطلب استشارة لجمعيتك</span>
                      <ArrowLeft className="size-4" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="w-full justify-center bg-background"
                  >
                    <Link href="/sectors/association-services">
                      تفاصيل خدمات الجمعيات
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

export default StrategicPartnershipBanner;
