"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Handshake,
  ShieldCheck,
  ArrowLeft,
} from "lucide-react";
import { STRATEGIC_PARTNERSHIP } from "@/data/siteContent";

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
      className={`w-full font-arabic relative overflow-hidden ${
        variant === "home"
          ? "py-12 sm:py-16 bg-[#F2F8FC] border-y border-[#E2ECF5]"
          : variant === "portal"
          ? "py-10 sm:py-14 bg-white border-b border-[#E2ECF5]"
          : variant === "compact"
          ? "py-8 sm:py-12 bg-[#F2F8FC] border-b border-[#E2ECF5]"
          : "py-12 sm:py-16 bg-[#F2F8FC] border-b border-[#E2ECF5]"
      } ${className}`}
      aria-label="الشراكة الاستراتيجية الرسمية"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-[2rem] p-2 sm:p-2.5 bg-gradient-to-b from-[#E2ECF5] via-white to-[#E2ECF5]/80 border-2 border-[#E2ECF5] shadow-xs hover:shadow-md transition-all text-right"
        >
          {/* Inner Core Enclosure */}
          <div className="rounded-[calc(2rem-0.5rem)] bg-white p-6 sm:p-10 lg:p-12 relative overflow-hidden border border-[#E2ECF5]/40">
            {/* Subtle Accent Stripe on top */}
            <div className="absolute top-0 right-0 left-0 h-1.5 bg-gradient-to-l from-[#163063] via-[#2360A5] to-[#47A3B8]" />

            {/* Grid Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Right Information Block (8 Cols) */}
              <div className="lg:col-span-8 space-y-4">
                {/* Partner Badge */}
                <div className="inline-flex flex-wrap items-center gap-2 px-4 py-1.5 rounded-full bg-[#F2F8FC] border border-[#E2ECF5] text-xs font-bold text-[#163063] shadow-2xs">
                  <Handshake className="w-4 h-4 text-[#2360A5]" />
                  <span className="text-[#2360A5]">شراكة استراتيجية معتمدة</span>
                  <span className="text-[#3488C4] hidden sm:inline">•</span>
                  <span className="text-[#47A3B8] font-bold">
                    {STRATEGIC_PARTNERSHIP.tagline}
                  </span>
                </div>

                {/* Main Headline */}
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#163063] leading-snug tracking-tight">
                  {STRATEGIC_PARTNERSHIP.fullBadge}
                </h2>

                {/* Body Summary */}
                <p className="text-sm sm:text-base text-[#526071] leading-relaxed max-w-3xl font-normal">
                  {STRATEGIC_PARTNERSHIP.summary}
                </p>

                {/* Three Strategic Pillars */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  {STRATEGIC_PARTNERSHIP.pillars.map((pillar, idx) => {
                    const colors = ["#163063", "#2360A5", "#47A3B8"];
                    const color = colors[idx % colors.length];
                    return (
                      <div
                        key={pillar.title}
                        className="bg-[#F2F8FC] border border-[#E2ECF5] rounded-xl p-3.5 transition-colors"
                      >
                        <div className="flex items-center gap-2 mb-1.5">
                          <span
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: color }}
                          />
                          <h3
                            className="text-sm font-bold"
                            style={{ color }}
                          >
                            {pillar.title}
                          </h3>
                        </div>
                        <p className="text-xs text-[#526071] leading-relaxed">
                          {pillar.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Left Action Box (4 Cols) */}
              <div className="lg:col-span-4 bg-[#F2F8FC] border border-[#E2ECF5] rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5 text-center sm:text-right">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-white border border-[#E2ECF5] flex items-center justify-center text-[#163063] shadow-2xs mb-3 mx-auto sm:mr-0">
                    <ShieldCheck className="w-6 h-6 text-[#2360A5]" />
                  </div>
                  <h4 className="text-base font-bold text-[#163063] mb-1.5">
                    تمكين مؤسسي متكامل للجمعيات
                  </h4>
                  <p className="text-xs text-[#526071] leading-relaxed">
                    نرافق الجمعيات والأوقاف عبر حلول التأسيس، الحوكمة، دراسات
                    المشاريع، وإعداد ملفات المانحين المعتمدة.
                  </p>
                </div>

                <div className="space-y-2.5 pt-2">
                  <Link
                    href="/start-project?service=association-services&entity=charity"
                    className="w-full inline-flex items-center justify-between py-2.5 px-4 rounded-xl bg-[#163063] hover:bg-[#2360A5] text-white text-xs sm:text-sm font-bold shadow-sm transition-all group"
                  >
                    <span>اطلب استشارة لجمعيتك</span>
                    <span className="w-7 h-7 rounded-lg bg-white/15 flex items-center justify-center transition-transform group-hover:-translate-x-1 shrink-0">
                      <ArrowLeft className="w-3.5 h-3.5 text-white" />
                    </span>
                  </Link>

                  <Link
                    href="/sectors/association-services"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-[#E2ECF5]/60 border border-[#E2ECF5] text-[#2360A5] text-xs font-bold transition-all"
                  >
                    <span>تفاصيل خدمات الجمعيات</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default StrategicPartnershipBanner;
