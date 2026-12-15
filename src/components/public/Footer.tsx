import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { LegalModals } from "@/components/public/LegalModals";

export function Footer() {
  return (
    <footer
      dir="rtl"
      className="mt-auto w-full border-t border-[#E2ECF5] bg-white pt-16 pb-20 md:py-16"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 flex justify-center">
          <BrandLogo className="h-10 w-auto" showSubtitle={false} />
        </div>

        <div className="grid grid-cols-1 gap-8 border-t border-[#E2ECF5] pt-10 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <h3 className="font-bold text-[#163063]">رواسي العمر</h3>
            <ul className="space-y-2.5 text-[#526071]">
              <li>
                <Link href="/" className="transition-colors hover:text-[#163063]">
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-[#163063]">
                  من نحن
                </Link>
              </li>
              <li>
                <Link href="/start-project" className="transition-colors hover:text-[#163063]">
                  تواصل معنا
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-bold text-[#163063]">القطاعات</h3>
            <ul className="space-y-2.5 text-[#526071]">
              <li>
                <Link href="/sectors" className="transition-colors hover:text-[#163063]">
                  التقنية والحلول الرقمية
                </Link>
              </li>
              <li>
                <Link href="/sectors" className="transition-colors hover:text-[#163063]">
                  المشاريع المجتمعية
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-bold text-[#163063]">القطاع غير الربحي</h3>
            <ul className="space-y-2.5 text-[#526071]">
              <li>
                <Link href="/non-profit" className="transition-colors hover:text-[#163063]">
                  الشراكة مع حاضنة الجمعيات
                </Link>
              </li>
              <li>
                <Link href="/impact" className="transition-colors hover:text-[#163063]">
                  قياس الأثر
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-bold text-[#163063]">بيانات التواصل</h3>
            <ul className="space-y-2.5 text-[#526071]">
              <li>
                <a
                  href="tel:+966538881885"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#163063]"
                >
                  <Phone className="size-4 shrink-0 text-[#47A3B8]" />
                  <span dir="ltr" className="inline-block whitespace-nowrap font-mono">
                    +966 53 888 1885
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@rawasialomar.sa"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#163063]"
                >
                  <Mail className="size-4 shrink-0 text-[#47A3B8]" />
                  <span dir="ltr" className="inline-block whitespace-nowrap">
                    info@rawasialomar.sa
                  </span>
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="size-4 shrink-0 text-[#47A3B8]" />
                <span>الرياض، المملكة العربية السعودية</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#E2ECF5] pt-6 text-center text-xs text-[#526071] sm:flex-row sm:text-right">
          <p>
            ©{" "}
            <span dir="ltr" className="inline-block whitespace-nowrap font-mono">
              2026
            </span>{" "}
            رواسي العمر. جميع الحقوق محفوظة.
          </p>
          <LegalModals />
        </div>
      </div>
    </footer>
  );
}

export default Footer;
