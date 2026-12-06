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

const TRUST_SIGNALS = [
  { icon: CheckCircle2, label: "ترخيص واعتماد رسمي" },
  { icon: ShieldCheck, label: "مواءمة تامة لرؤية 2030" },
  { icon: Handshake, label: "شراكات استراتيجية رصينة" },
];

export function HomeHero() {
  return (
    <section className="relative w-full bg-background">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Column */}
          <div className="flex flex-col items-start text-right lg:col-span-7">
            <Badge
              variant="secondary"
              className="mb-6 gap-2 border border-border px-3.5 py-1 text-xs font-semibold text-primary"
            >
              <span className="size-1.5 rounded-full bg-brand-teal" />
              كيان سعودي متكامل للتطوير والتنفيذ
            </Badge>

            <h1 className="text-4xl font-bold leading-[1.35] tracking-tight text-primary sm:text-5xl sm:leading-[1.28] lg:text-[3.5rem] lg:leading-[1.24]">
              نصنع المشاريع...{" "}
              <span className="text-brand-blue">ونبني لها عمراً من الأثر.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              نجمع بين التخطيط الاستشاري والتنفيذ الميداني المتكامل تحت مظلة
              واحدة؛ نقود المشاريع من لحظة التأسيس وحتى استقرار التشغيل بمعايير
              حوكمة صارمة وجودة تنفيذ موثقة تواكب مستهدفات رؤية المملكة 2030.
            </p>

            {/* Clean shadcn/ui CTA Pair */}
            <div className="mt-8 flex w-full flex-wrap items-center gap-3 sm:w-auto">
              <Button asChild size="xl" className="w-full sm:w-auto">
                <Link href="/start-project">
                  <span>ابدأ مشروعك الآن</span>
                  <ArrowLeft className="size-4" />
                </Link>
              </Button>

              <Button
                asChild
                variant="outline"
                size="xl"
                className="w-full sm:w-auto"
              >
                <a href="#sectors">
                  <Layers className="size-4 text-brand-blue" />
                  <span>استكشف خدماتنا المعتمدة</span>
                </a>
              </Button>
            </div>

            <Separator className="my-8 max-w-xl" />

            {/* Clean Hairline Trust Strip */}
            <div className="grid w-full max-w-xl grid-cols-1 gap-4 sm:grid-cols-3">
              {TRUST_SIGNALS.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2.5 text-sm font-medium text-muted-foreground"
                >
                  <Icon className="size-4 shrink-0 text-brand-teal" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Architectural Editorial Visual */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-border bg-secondary">
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src="/images/hero-architecture.jpg"
                  alt="العمارة المؤسسية الحديثة ومراكز التنفيذ لرواسي العمر في الرياض"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>

              {/* Minimal Floating Spec Caption */}
              <div className="absolute inset-x-4 bottom-4 rounded-xl border border-border/80 bg-background/95 p-4 backdrop-blur-md">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-brand-blue">
                      نموذج التسليم المتكامل
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-primary">
                      جهة واحدة، مسار واضح للتطوير والتنفيذ
                    </p>
                  </div>
                  <Badge
                    variant="secondary"
                    className="shrink-0 font-mono text-xs text-primary"
                    dir="ltr"
                  >
                    VISION 2030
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
