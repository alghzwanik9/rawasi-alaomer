"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  MapPin,
  CheckCircle2,
  Clock,
  Images,
} from "lucide-react";
import { PortfolioProject } from "@/data/portalEnterpriseSeed";
import {
  DEFAULT_SITE_CMS_CONFIG,
  PortfolioSectionCmsConfig,
} from "@/data/siteCms";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface HomePortfolioProps {
  projects: PortfolioProject[];
  cms?: PortfolioSectionCmsConfig;
}

export function HomePortfolio({
  projects,
  cms = DEFAULT_SITE_CMS_CONFIG.portfolioSection,
}: HomePortfolioProps) {
  const [photoMode, setPhotoMode] = useState<Record<string, "after" | "before">>(
    {}
  );

  const visibleProjects = projects
    .filter((p) => p.isPublished)
    .slice(0, cms.maxItems || 6);

  if (visibleProjects.length === 0) {
    return null;
  }

  return (
    <section
      id="portfolio"
      dir="rtl"
      className="w-full scroll-mt-24 bg-white py-12 sm:py-16 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8 flex flex-col justify-between gap-5 md:mb-12 md:flex-row md:items-end">
          <div className="max-w-2xl text-right">
            <Badge
              variant="secondary"
              className="gap-1.5 border border-[#3488C4]/20 bg-[#F2F8FC] px-3 py-1 text-xs font-semibold text-[#2360A5]"
            >
              <Images className="size-3.5 text-[#47A3B8]" />
              <span>{cms.badgeText}</span>
            </Badge>
            <h2 className="mt-3 text-2xl font-bold leading-snug text-[#163063] md:text-3xl">
              {cms.title}
            </h2>
            <p className="mt-2.5 text-[15px] font-normal leading-[1.65] text-[#475569] md:mt-3 md:text-base">
              {cms.subtitle}
            </p>
          </div>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="w-fit border-[#CBD5E1] bg-white text-[#163063] hover:border-[#3488C4] hover:bg-[#F2F8FC]"
          >
            <Link href="/start-project">
              <span>اطلب مشروعاً مشابهاً</span>
              <ArrowLeft className="size-4" />
            </Link>
          </Button>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {visibleProjects.map((project) => {
            const activeMode = photoMode[project.id] || "after";
            const hasBefore =
              Boolean(project.beforeImage) &&
              project.beforeImage !== project.afterImage;
            const currentImage =
              activeMode === "before" && project.beforeImage
                ? project.beforeImage
                : project.afterImage || project.beforeImage;

            return (
              <article
                key={project.id}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2ECF5] bg-white transition-all duration-200 hover:border-[#3488C4] hover:shadow-[0_8px_24px_rgba(22,48,99,0.06)]"
              >
                {/* Visual Frame */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E2ECF5] bg-[#F2F8FC]">
                  {currentImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={currentImage}
                      alt={`${project.title} - ${activeMode === "before" ? "قبل التنفيذ" : "بعد التنفيذ"}`}
                      className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex size-full items-center justify-center text-xs text-[#475569]">
                      لا توجد صورة متاحة
                    </div>
                  )}

                  {/* Top Badges */}
                  <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                    <span className="rounded-lg border border-[#E2ECF5] bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#163063] backdrop-blur-sm">
                      {project.sectorName}
                    </span>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm",
                        project.status === "completed"
                          ? "bg-emerald-50/95 text-emerald-700 border border-emerald-200"
                          : "bg-sky-50/95 text-[#2360A5] border border-[#3488C4]/30"
                      )}
                    >
                      {project.status === "completed" ? (
                        <CheckCircle2 className="size-3" />
                      ) : (
                        <Clock className="size-3" />
                      )}
                      {project.status === "completed" ? "مكتمل" : "قيد التنفيذ"}
                    </span>
                  </div>

                  {/* Before / After Switcher */}
                  {hasBefore && (
                    <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-lg border border-[#E2ECF5] bg-white/95 p-1 shadow-sm backdrop-blur-sm">
                      <button
                        type="button"
                        onClick={() =>
                          setPhotoMode((prev) => ({
                            ...prev,
                            [project.id]: "after",
                          }))
                        }
                        className={cn(
                          "rounded-md px-2 py-0.5 text-[11px] font-semibold transition-colors",
                          activeMode === "after"
                            ? "bg-[#163063] text-white"
                            : "text-[#475569] hover:text-[#163063]"
                        )}
                      >
                        بعد
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setPhotoMode((prev) => ({
                            ...prev,
                            [project.id]: "before",
                          }))
                        }
                        className={cn(
                          "rounded-md px-2 py-0.5 text-[11px] font-semibold transition-colors",
                          activeMode === "before"
                            ? "bg-[#163063] text-white"
                            : "text-[#475569] hover:text-[#163063]"
                        )}
                      >
                        قبل
                      </button>
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-5 md:p-6">
                  <div>
                    <h3 className="text-base font-bold leading-snug text-[#163063] md:text-lg">
                      {project.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-[1.65] text-[#475569]">
                      {project.summary}
                    </p>

                    {project.scope && project.scope.length > 0 && (
                      <ul className="mt-3.5 space-y-1.5 border-t border-[#E2ECF5] pt-3.5">
                        {project.scope.slice(0, 2).map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs text-[#475569]"
                          >
                            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#47A3B8]" />
                            <span className="line-clamp-1">{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Card Footer */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2ECF5] pt-3.5 text-xs text-[#475569]">
                    <div className="flex items-center gap-1.5 font-medium text-[#1E293B]">
                      <Building2 className="size-3.5 text-[#3488C4]" />
                      <span className="line-clamp-1">{project.clientName}</span>
                    </div>
                    <div className="flex items-center gap-1 text-[#475569]">
                      <MapPin className="size-3.5 text-[#47A3B8]" />
                      <span>{project.city}</span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default HomePortfolio;
