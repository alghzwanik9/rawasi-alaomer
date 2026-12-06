import React from "react";
import { STRUCTURAL_METRICS } from "@/data/siteContent";

export function HomeMetrics() {
  return (
    <section
      dir="rtl"
      aria-label="مؤشرات الجاهزية المؤسسية"
      className="w-full scroll-mt-24 border-y border-[#E2ECF5] bg-[#F2F8FC]/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-px bg-[#E2ECF5] lg:grid-cols-4">
          {STRUCTURAL_METRICS.map((item) => (
            <div
              key={item.label}
              className="flex flex-col justify-between bg-[#F7FBFE] p-4 text-right sm:p-6 lg:px-6 lg:py-8"
            >
              <div>
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="h-5 w-1 rounded-full shrink-0"
                    style={{ backgroundColor: item.accent }}
                  />
                  <div className="font-mono text-2xl font-bold tracking-tight text-[#163063] tabular-nums sm:text-3xl md:text-4xl">
                    <span dir="ltr" className="inline-block whitespace-nowrap">
                      {item.num}
                    </span>
                  </div>
                </div>
                <h3 className="mt-2.5 text-sm font-semibold leading-snug text-[#1E293B] sm:mt-3 sm:text-base md:text-lg">
                  {item.label}
                </h3>
                <p className="mt-1.5 text-xs font-normal leading-[1.6] text-[#475569] sm:mt-2 sm:text-sm md:text-[15px] md:leading-[1.65]">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HomeMetrics;
