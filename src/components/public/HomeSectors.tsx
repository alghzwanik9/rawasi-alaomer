"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FileSpreadsheet,
  Calculator,
  FolderCheck,
  Activity,
  CheckCircle2,
  HeartHandshake,
  ArrowLeft,
  Layers,
} from "lucide-react";
import { OFFICIAL_SERVICES } from "@/data/siteContent";

function getServiceIcon(slug: string) {
  switch (slug) {
    case "project-design":
      return <FileSpreadsheet className="w-6 h-6 text-[#163063]" />;
    case "studies-budgets":
      return <Calculator className="w-6 h-6 text-[#2360A5]" />;
    case "documentation-opportunities":
      return <FolderCheck className="w-6 h-6 text-[#3488C4]" />;
    case "monitoring-evaluation":
      return <Activity className="w-6 h-6 text-[#2360A5]" />;
    case "project-closure":
      return <CheckCircle2 className="w-6 h-6 text-[#47A3B8]" />;
    case "association-services":
      return <HeartHandshake className="w-6 h-6 text-[#163063]" />;
    default:
      return <Layers className="w-6 h-6 text-[#163063]" />;
  }
}

export function HomeSectors() {
  return (
    <section
      className="w-full py-20 lg:py-28 bg-[#F2F8FC] border-b border-[#E2ECF5] font-arabic"
      id="sectors"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl text-right">
            <div className="inline-flex items-center gap-2 bg-white px-4 py-1.5 rounded-full mb-4 shadow-2xs border border-[#E2ECF5]">
              <Layers className="w-4 h-4 text-[#163063]" />
              <span className="text-xs sm:text-sm font-bold text-[#163063]">
                منظومة الخدمات الرسمية المعتمدة
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#163063] tracking-tight">
              خدماتنا الست الأساسية
            </h2>
            <p className="text-base sm:text-lg text-[#526071] mt-3 leading-relaxed">
              حلول استشارية وتنفيذية متكاملة تغطي دورة حياة المشاريع والتطوير
              المؤسسي وفق اشتراطات الجهات المانحة والمشرفة بالمملكة.
            </p>
          </div>
          <div className="shrink-0">
            <Link
              href="/sectors"
              className="inline-flex items-center gap-2 text-[#163063] hover:text-[#2360A5] font-bold text-sm sm:text-base group"
            >
              <span>استعراض كافة تفاصيل الخدمات</span>
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            </Link>
          </div>
        </div>

        {/* 6 Services Grid (2 rows of 3 cards on desktop) with Double-Bezel Architecture */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-right">
          {OFFICIAL_SERVICES.map((srv, idx) => (
            <motion.div
              key={srv.slug}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="rounded-[1.75rem] p-2 bg-gradient-to-b from-[#E2ECF5] via-white to-[#E2ECF5]/70 border border-[#E2ECF5] hover:border-[#3488C4]/60 hover:shadow-[0_12px_36px_rgba(22,48,99,0.08)] transition-all duration-300 group flex flex-col"
            >
              {/* Inner Core Surface */}
              <div className="rounded-[calc(1.75rem-0.5rem)] bg-white p-6 sm:p-7 flex flex-col justify-between h-full relative overflow-hidden border border-[#E2ECF5]/50">
                {/* Top Accent Stripe */}
                <div
                  className="absolute top-0 right-0 left-0 h-1.5 transition-all duration-300 group-hover:h-2"
                  style={{ backgroundColor: srv.accentColor }}
                />

                <div>
                  <div className="flex items-center justify-between mb-5 pt-1">
                    <span
                      className="text-3xl sm:text-4xl font-extrabold opacity-25 font-arabic group-hover:opacity-40 transition-opacity"
                      style={{ color: srv.accentColor }}
                    >
                      {srv.number}
                    </span>
                    <div className="w-12 h-12 rounded-xl bg-[#F2F8FC] border border-[#E2ECF5] flex items-center justify-center group-hover:bg-[#163063] group-hover:text-white group-hover:scale-105 transition-all duration-200">
                      {getServiceIcon(srv.slug)}
                    </div>
                  </div>

                  <div className="mb-2">
                    <span
                      className="text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-[#F2F8FC] border border-[#E2ECF5]"
                      style={{ color: srv.accentColor }}
                    >
                      {srv.badgeText}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#163063] mb-1 leading-snug group-hover:text-[#2360A5] transition-colors">
                    {srv.title}
                  </h3>
                  {srv.enTitle && (
                    <p className="text-xs text-[#2360A5] font-semibold mb-3 tracking-wider font-sans" dir="ltr">
                      {srv.enTitle}
                    </p>
                  )}

                  <p className="text-sm text-[#526071] mb-5 leading-relaxed font-normal">
                    {srv.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {srv.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-[#F2F8FC] border border-[#E2ECF5] text-[#163063] text-xs font-semibold px-2.5 py-1 rounded-lg"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons: Button-in-Button CTA + Detail Link */}
                <div className="pt-4 border-t border-[#E2ECF5] space-y-2">
                  <Link
                    href={`/start-project?service=${srv.slug}`}
                    className="w-full inline-flex items-center justify-between py-2 px-4 rounded-xl bg-[#163063] hover:bg-[#2360A5] text-white text-xs sm:text-sm font-bold shadow-xs hover:shadow-md transition-all group/btn"
                  >
                    <span>اطلب هذه الخدمة الآن</span>
                    <span className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center transition-transform group-hover/btn:-translate-x-1 shrink-0">
                      <ArrowLeft className="w-4 h-4 text-white" />
                    </span>
                  </Link>

                  <Link
                    href={`/sectors/${srv.slug}`}
                    className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold text-[#526071] hover:text-[#163063] hover:bg-[#F2F8FC] transition-colors"
                  >
                    <span>تفاصيل ومخرجات الخدمة</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HomeSectors;
