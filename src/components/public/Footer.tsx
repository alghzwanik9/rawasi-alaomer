import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, ArrowUpLeft } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { OFFICIAL_SERVICES } from "@/data/siteContent";

export function Footer() {
  return (
    <footer className="mt-auto w-full border-t border-border bg-secondary/40 text-foreground">
      <div className="mx-auto max-w-7xl px-4 pb-24 pt-14 sm:px-6 sm:pb-20 lg:px-8 lg:pt-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="flex flex-col items-start gap-4 lg:col-span-5">
            <BrandLogo className="h-9 w-auto" />
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              منظومة سعودية متكاملة للتطوير والتنفيذ والاستدامة المؤسسية، تواكب
              مستهدفات رؤية المملكة 2030 وترسّخ قواعد البناء الرصين تحت مبدأ
              «جهة واحدة، مسار واضح».
            </p>
            <Badge
              variant="outline"
              className="gap-2 bg-background px-3 py-1 text-xs font-medium text-primary"
            >
              <span className="size-1.5 rounded-full bg-brand-teal" />
              كيان استشاري وتنفيذي مرخص ومعتمد
            </Badge>
          </div>

          {/* Official Services */}
          <div className="flex flex-col gap-3 lg:col-span-3">
            <h3 className="text-sm font-semibold text-primary">
              خدماتنا المعتمدة
            </h3>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              {OFFICIAL_SERVICES.map((srv) => (
                <li key={srv.slug}>
                  <Link
                    href={`/sectors/${srv.slug}`}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-primary"
                  >
                    <span>{srv.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Ecosystem */}
          <div className="flex flex-col gap-3 lg:col-span-2">
            <h3 className="text-sm font-semibold text-primary">المنظومة</h3>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link
                  href="/non-profit"
                  className="transition-colors hover:text-primary"
                >
                  القطاع غير الربحي
                </Link>
              </li>
              <li>
                <Link
                  href="/marjea"
                  className="transition-colors hover:text-primary"
                >
                  مرجع الجمعيات
                </Link>
              </li>
              <li>
                <Link
                  href="/impact"
                  className="transition-colors hover:text-primary"
                >
                  قياس الأثر والتنفيذ
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-primary"
                >
                  من نحن
                </Link>
              </li>
              <li>
                <Link
                  href="/start-project"
                  className="inline-flex items-center gap-1 font-semibold text-brand-blue transition-colors hover:text-primary"
                >
                  <span>بدء تأهيل مشروع</span>
                  <ArrowUpLeft className="size-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Executive Contact */}
          <div className="flex flex-col gap-3 lg:col-span-2">
            <h3 className="text-sm font-semibold text-primary">
              التواصل التنفيذي
            </h3>
            <div className="space-y-3 text-sm text-muted-foreground">
              <a
                href="tel:+966538881885"
                className="flex items-center gap-2 transition-colors hover:text-primary"
              >
                <Phone className="size-4 shrink-0 text-brand-blue" />
                <span dir="ltr" className="tabular-nums font-medium">
                  +966 53 888 1885
                </span>
              </a>
              <a
                href="mailto:info@rawasialomar.sa"
                className="flex items-center gap-2 transition-colors hover:text-primary"
              >
                <Mail className="size-4 shrink-0 text-brand-blue" />
                <span dir="ltr" className="text-xs sm:text-sm">
                  info@rawasialomar.sa
                </span>
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand-blue" />
                <span>الرياض، المملكة العربية السعودية</span>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col items-center justify-between gap-3 text-xs text-muted-foreground sm:flex-row">
          <p>جميع الحقوق محفوظة لشركة رواسي العمر للتطوير والاستدامة © 2026</p>
          <div className="flex items-center gap-3">
            <span>الاستدامة المؤسسية والتميز التنفيذي</span>
            <span aria-hidden="true">•</span>
            <span>المملكة العربية السعودية</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
