import React from "react";
import { STRUCTURAL_METRICS } from "@/data/siteContent";

export function HomeMetrics() {
  return (
    <section
      aria-label="مؤشرات الجاهزية المؤسسية"
      className="w-full border-y border-border bg-secondary/40"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 divide-y divide-border sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:divide-x-reverse">
          {STRUCTURAL_METRICS.map((item) => (
            <div
              key={item.label}
              className="flex flex-col justify-between py-8 text-right sm:px-6 lg:first:ps-0 lg:last:pe-0"
            >
              <div>
                <div className="font-mono text-3xl font-bold tracking-tight text-primary tabular-nums sm:text-4xl">
                  {item.num}
                </div>
                <h3 className="mt-3 text-base font-semibold text-foreground">
                  {item.label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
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
