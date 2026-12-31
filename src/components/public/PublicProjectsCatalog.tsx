"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Cpu,
  FolderKanban,
  HeartHandshake,
  Layers,
  Sparkles,
} from "lucide-react";
import { CORE_PILLARS, PILLAR_LABEL_MAP, PillarSlug } from "@/data/siteContent";
import {
  PublicShowcaseProject,
  ShowcaseProjectStatus,
} from "@/lib/publicProjects";
import { cn } from "@/lib/utils";

interface PublicProjectsCatalogProps {
  projects: PublicShowcaseProject[];
}

const PILLAR_STRIPE_MAP: Record<PillarSlug, string> = {
  "tech-solutions": "bg-[#163063]",
  "project-execution": "bg-[#2360A5]",
  "future-enablers": "bg-[#3488C4]",
  "technical-enablement": "bg-[#47A3B8]",
};

const STATUS_META: Record<
  ShowcaseProjectStatus,
  { label: string; className: string }
> = {
  planning: {
    label: "قيد التخطيط",
    className: "border-[#CBD5E1] bg-[#F2F8FC] text-[#163063]",
  },
  active: {
    label: "قيد التنفيذ",
    className: "border-[#2360A5]/20 bg-[#2360A5]/10 text-[#2360A5]",
  },
  review: {
    label: "مرحلة المراجعة",
    className: "border-[#47A3B8]/30 bg-[#47A3B8]/15 text-[#163063]",
  },
  completed: {
    label: "مكتمل ومسلّم",
    className: "border-emerald-500/25 bg-emerald-500/10 text-emerald-700",
  },
  archived: {
    label: "مؤرشف",
    className: "border-[#CBD5E1] bg-slate-100 text-[#475569]",
  },
};

function getPillarIcon(slug: PillarSlug) {
  const iconClass = "size-5 text-[#2360A5]";
  switch (slug) {
    case "tech-solutions":
      return <Cpu className={iconClass} />;
    case "project-execution":
      return <Layers className={iconClass} />;
    case "future-enablers":
      return <Sparkles className={iconClass} />;
    case "technical-enablement":
      return <HeartHandshake className={iconClass} />;
  }
}

export function PublicProjectsCatalog({ projects }: PublicProjectsCatalogProps) {
  const [activePillar, setActivePillar] = useState<string>("all");

  const filtered = useMemo(() => {
    if (activePillar === "all") return projects;
    return projects.filter((p) => p.pillarSlug === activePillar);
  }, [projects, activePillar]);

  return (
    <div className="space-y-8">
      {/* Pillar Filter Pills */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => setActivePillar("all")}
          className={cn(
            "rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm",
            activePillar === "all"
              ? "border-[#163063] bg-[#163063] text-white"
              : "border-[#E2ECF5] bg-white text-[#475569] hover:border-[#3488C4] hover:text-[#163063]"
          )}
        >
          جميع المشاريع (
          <span dir="ltr" className="inline-block font-mono tabular-nums">
            {projects.length}
          </span>
          )
        </button>

        {CORE_PILLARS.map((pillar) => {
          const count = projects.filter((p) => p.pillarSlug === pillar.slug).length;
          return (
            <button
              type="button"
              key={pillar.slug}
              onClick={() => setActivePillar(pillar.slug)}
              className={cn(
                "rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm",
                activePillar === pillar.slug
                  ? "border-[#163063] bg-[#163063] text-white"
                  : "border-[#E2ECF5] bg-white text-[#475569] hover:border-[#3488C4] hover:text-[#163063]"
              )}
            >
              {pillar.title} (
              <span dir="ltr" className="inline-block font-mono tabular-nums">
                {count}
              </span>
              )
            </button>
          );
        })}
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#E2ECF5] bg-[#F2F8FC]/60 p-10 text-center md:p-16">
          <div className="mx-auto flex size-14 items-center justify-center rounded-2xl border border-[#E2ECF5] bg-white text-[#2360A5]">
            <FolderKanban className="size-7" />
          </div>
          <h2 className="mt-5 text-xl font-bold text-[#163063] md:text-2xl">
            {projects.length === 0
              ? "قائمة مشاريعنا قيد التجهيز والنشر"
              : "لا توجد مشاريع منشورة ضمن هذه الركيزة حالياً"}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-[1.65] text-[#475569] md:text-base">
            {projects.length === 0
              ? "نعمل حالياً على رفع وتوثيق قائمة مشاريعنا وصورها الميدانية ومؤشرات أثرها مباشرة من لوحة التحكم. يمكنك استعراض ركائز التنفيذ الأربع أو التواصل معنا لبدء مشروعك."
              : "يمكنك استعراض بقية الركائز أو بدء مشروع جديد بالتواصل المباشر مع فريقنا التنفيذي."}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/start-project"
              className="inline-flex items-center gap-2 rounded-xl bg-[#163063] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2360A5]"
            >
              <span>حدثنا عن مشروعك</span>
              <ArrowLeft className="size-4" />
            </Link>
            <Link
              href="/sectors"
              className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-6 py-3 text-sm font-semibold text-[#163063] transition-colors hover:border-[#3488C4] hover:bg-[#F2F8FC]"
            >
              <span>استعراض ركائز التنفيذ</span>
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => {
            const statusMeta = STATUS_META[project.status];
            const metricEntries = Object.entries(project.outcomesMetrics).slice(
              0,
              4
            );

            return (
              <article
                key={project.id}
                className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#E2ECF5] bg-white transition-colors hover:border-[#3488C4]"
              >
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 z-10 h-1 ${PILLAR_STRIPE_MAP[project.pillarSlug]}`}
                />

                <div className="flex flex-1 flex-col">
                  {project.coverImageUrl ? (
                    <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#E2ECF5] bg-[#F2F8FC]">
                      <img
                        src={project.coverImageUrl}
                        alt={project.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ) : null}

                  <div className="flex flex-1 flex-col justify-between p-6 md:p-8">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex size-10 items-center justify-center rounded-xl border border-[#E2ECF5] bg-[#F2F8FC]">
                          {getPillarIcon(project.pillarSlug)}
                        </div>
                        <span
                          className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${statusMeta.className}`}
                        >
                          {statusMeta.label}
                        </span>
                      </div>

                      <p className="mt-4 text-xs font-semibold text-[#2360A5]">
                        {PILLAR_LABEL_MAP[project.pillarSlug]}
                      </p>

                      <h2 className="mt-1.5 text-xl font-bold leading-snug text-[#163063]">
                        {project.title}
                      </h2>

                      {project.summary && (
                        <p className="mt-2.5 text-sm leading-[1.65] text-[#475569]">
                          {project.summary}
                        </p>
                      )}

                      {metricEntries.length > 0 && (
                        <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-[#E2ECF5] pt-4">
                          {metricEntries.map(([label, val]) => (
                            <div
                              key={label}
                              className="rounded-xl border border-[#E2ECF5] bg-[#F2F8FC]/60 p-3"
                            >
                              <dt className="text-[11px] font-medium text-[#475569]">
                                {label}
                              </dt>
                              <dd className="mt-1 font-mono text-sm font-bold text-[#163063]">
                                <span
                                  dir="ltr"
                                  className="inline-block whitespace-nowrap tabular-nums"
                                >
                                  {String(val)}
                                </span>
                              </dd>
                            </div>
                          ))}
                        </dl>
                      )}
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#E2ECF5] pt-4 text-xs">
                      {project.targetEndDate ? (
                        <span className="text-[#475569]">
                          المستهدف:{" "}
                          <span
                            dir="ltr"
                            className="inline-block whitespace-nowrap font-mono font-medium text-[#163063]"
                          >
                            {project.targetEndDate}
                          </span>
                        </span>
                      ) : (
                        <span className="text-[#475569]">مشروع موثق</span>
                      )}

                      <Link
                        href={`/start-project?service=${project.pillarSlug}`}
                        className="inline-flex items-center gap-1 font-semibold text-[#2360A5] transition-colors hover:text-[#163063]"
                      >
                        <span>اطلب مشروعاً مماثلاً</span>
                        <ArrowLeft className="size-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
