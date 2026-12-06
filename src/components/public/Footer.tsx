import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, ArrowUpLeft } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { OFFICIAL_SERVICES } from "@/data/siteContent";

export function Footer() {
  return (
    <footer
      dir="rtl"
      className="mt-auto w-full border-t border-[#E2ECF5] bg-[#F2F8FC]/60 text-[#0E1D2B]"
    >
      <div className="mx-auto max-w-7xl px-4 pb-24 pt-16 sm:px-6 md:pb-20 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand Summary */}
          <div className="flex flex-col items-start gap-4 lg:col-span-5">
            <BrandLogo className="h-9 w-auto" />
            <p className="max-w-md text-[15px] font-normal leading-[1.65] text-[#475569] md:text-base">
              منظومة سعودية متكاملة للتطوير والتنفيذ والاستدامة المؤسسية، تواكب
              مستهدفات رؤية المملكة{" "}
              <span
                dir="ltr"
                className="inline-block whitespace-nowrap font-mono"
              >
                2030
              </span>{" "}
              وترسّخ قواعد البناء الرصين تحت مبدأ «جهة واحدة، مسار واضح».
            </p>
            <Badge
              variant="secondary"
              className="gap-2 border border-[#3488C4]/20 bg-[#F2F8FC] px-3 py-1 text-xs font-medium text-[#2360A5]"
            >
              <span className="size-1.5 rounded-full bg-[#47A3B8]" />
              كيان استشاري وتنفيذي مرخص ومعتمد
            </Badge>
          </div>

          {/* Official Services */}
          <div className="flex flex-col gap-3 lg:col-span-3">
            <h3 className="text-base font-semibold text-[#1E293B]">
              خدماتنا المعتمدة
            </h3>
            <ul className="space-y-2.5 text-sm text-[#475569]">
              {OFFICIAL_SERVICES.map((srv) => (
                <li key={srv.slug}>
                  <Link
                    href={`/sectors/${srv.slug}`}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#163063]"
                  >
                    <span>{srv.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Ecosystem */}
          <div className="flex flex-col gap-3 lg:col-span-2">
            <h3 className="text-base font-semibold text-[#1E293B]">المنظومة</h3>
            <ul className="space-y-2.5 text-sm text-[#475569]">
              <li>
                <Link
                  href="/non-profit"
                  className="transition-colors hover:text-[#163063]"
                >
                  القطاع غير الربحي
                </Link>
              </li>
              <li>
                <Link
                  href="/marjea"
                  className="transition-colors hover:text-[#163063]"
                >
                  مرجع الجمعيات
                </Link>
              </li>
              <li>
                <Link
                  href="/impact"
                  className="transition-colors hover:text-[#163063]"
                >
                  قياس الأثر والتنفيذ
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-[#163063]"
                >
                  من نحن
                </Link>
              </li>
              <li>
                <Link
                  href="/start-project"
                  className="inline-flex items-center gap-1 font-semibold text-[#2360A5] transition-colors hover:text-[#163063]"
                >
                  <span>ابدأ مشروعك</span>
                  <ArrowUpLeft className="size-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Executive Contact */}
          <div className="flex flex-col gap-3 lg:col-span-2">
            <h3 className="text-base font-semibold text-[#1E293B]">
              التواصل التنفيذي
            </h3>
            <div className="space-y-3 text-sm text-[#475569]">
              <a
                href="tel:+966538881885"
                className="flex items-center gap-2 transition-colors hover:text-[#163063]"
              >
                <Phone className="size-4 shrink-0 text-[#2360A5]" />
                <span
                  dir="ltr"
                  className="inline-block whitespace-nowrap font-mono font-medium tabular-nums"
                >
                  +966 53 888 1885
                </span>
              </a>
              <a
                href="mailto:info@rawasialomar.sa"
                className="flex items-center gap-2 transition-colors hover:text-[#163063]"
              >
                <Mail className="size-4 shrink-0 text-[#2360A5]" />
                <span
                  dir="ltr"
                  className="inline-block whitespace-nowrap text-xs sm:text-sm"
                >
                  info@rawasialomar.sa
                </span>
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-[#2360A5]" />
                <span>الرياض، المملكة العربية السعودية</span>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-[#E2ECF5]" />

        <div className="flex flex-col items-center justify-between gap-3 text-xs text-[#475569] sm:flex-row">
          <p>
            جميع الحقوق محفوظة لشركة رواسي العمر للتطوير والاستدامة ©{" "}
            <span dir="ltr" className="inline-block whitespace-nowrap font-mono">
              2026
            </span>
          </p>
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
