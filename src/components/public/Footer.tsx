import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { LegalModals } from "@/components/public/LegalModals";
import { CORE_PILLARS } from "@/data/siteContent";
import { OFFICIAL_CONTACT } from "@/lib/constants";

export function Footer() {
  return (
    <footer
      dir="rtl"
      className="mt-auto w-full border-t border-[#E2ECF5] bg-white pt-16 pb-24 md:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex justify-center">
          <BrandLogo className="h-10 w-auto" showSubtitle={false} />
        </div>

        <div className="grid grid-cols-1 gap-8 border-t border-[#E2ECF5] pt-10 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <h3 className="font-bold text-[#163063]">رواسي العمر</h3>
            <ul className="space-y-2.5 text-[#475569]">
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
            <h3 className="font-bold text-[#163063]">ركائز التنفيذ</h3>
            <ul className="space-y-2.5 text-[#475569]">
              {CORE_PILLARS.map((pillar) => (
                <li key={pillar.slug}>
                  <Link
                    href={`/sectors/${pillar.slug}`}
                    className="transition-colors hover:text-[#163063]"
                  >
                    {pillar.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-bold text-[#163063]">القطاع غير الربحي</h3>
            <ul className="space-y-2.5 text-[#475569]">
              <li>
                <Link href="/non-profit" className="transition-colors hover:text-[#163063]">
                  التكامل مع حاضنة الجمعيات
                </Link>
              </li>
              <li>
                <Link href="/impact" className="transition-colors hover:text-[#163063]">
                  قياس الأثر
                </Link>
              </li>
              <li>
                <Link href="/marjea" className="transition-colors hover:text-[#163063]">
                  مرجع الجمعيات (منتج معرفي رقمي)
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-bold text-[#163063]">بيانات التواصل</h3>
            <ul className="space-y-2.5 text-[#475569]">
              <li>
                <a
                  href={OFFICIAL_CONTACT.telUrl}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#163063]"
                >
                  <Phone className="size-4 shrink-0 text-[#47A3B8]" />
                  <span
                    dir="ltr"
                    className="inline-block whitespace-nowrap font-mono"
                  >
                    {OFFICIAL_CONTACT.display}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@rawasialomar.sa"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#163063]"
                >
                  <Mail className="size-4 shrink-0 text-[#47A3B8]" />
                  <span
                    dir="ltr"
                    className="inline-block whitespace-nowrap font-mono"
                  >
                    info@rawasialomar.sa
                  </span>
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="size-4 shrink-0 text-[#47A3B8]" />
                <span>{OFFICIAL_CONTACT.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#E2ECF5] pt-6 text-center text-xs text-[#475569] sm:flex-row sm:text-right">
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
