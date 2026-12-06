import React from "react";
import { STRUCTURAL_METRICS } from "@/data/siteContent";

export function HomeMetrics() {
  return (
    <section
      dir="rtl"
      aria-label="مؤشرات الجاهزية المؤسسية"
      className="w-full scroll-mt-24 border-y border-[#E2ECF5] bg-[#F2F8FC]/60"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 divide-y divide-[#E2ECF5] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:divide-x-reverse">
          {STRUCTURAL_METRICS.map((item) => (
            <div
              key={item.label}
              className="flex flex-col justify-between py-8 text-right sm:px-6 lg:first:ps-0 lg:last:pe-0"
            >
              <div>
                <div className="font-mono text-3xl font-bold tracking-tight text-[#163063] tabular-nums md:text-4xl">
                  <span dir="ltr" className="inline-block whitespace-nowrap">
                    {item.num}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-semibold text-[#1E293B] md:text-xl">
                  {item.label}
                </h3>
                <p className="mt-2 text-[15px] font-normal leading-[1.65] text-[#475569] md:text-base">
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
