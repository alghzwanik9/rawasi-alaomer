import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpenCheck,
  CheckCircle2,
  Cpu,
  HeartHandshake,
  Layers,
  Sparkles,
} from "lucide-react";
import {
  PILLAR_LABEL_MAP,
  PillarSlug,
  TURNKEY_BLUEPRINTS,
} from "@/data/siteContent";
import {
  PublicShowcaseProject,
  ShowcaseProjectStatus,
} from "@/lib/publicProjects";

interface ProjectsEnablersShowcaseProps {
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

export function ProjectsEnablersShowcase({
  projects,
}: ProjectsEnablersShowcaseProps) {
  const hasLiveProjects = projects.length > 0;

  return (
    <section
      id="showcase"
      className="scroll-mt-24 border-t border-[#E2ECF5] bg-[#F2F8FC]/60 py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#47A3B8]">
              المشاريع والمعززات الرقمية
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[#163063] md:text-3xl">
              نماذج التنفيذ و<span className="text-[#47A3B8]">الممكنات.</span>
            </h2>
            <p className="mt-3 text-base leading-[1.65] text-[#475569]">
              {hasLiveProjects
                ? "مشاريع وممكنات تنفيذية وتقنية منشورة مباشرة من منظومة تشغيل رواسي العمر بمؤشرات إنجاز وأثر موثقة."
                : "قوالب تنفيذية جاهزة للانطلاق تعكس مسارات رواسي العمر في الحلول التقنية وتنفيذ المشاريع وبناء المعززات المستقبلية إلى حين نشر سجلات المشاريع الميدانية المعتمدة."}
            </p>
          </div>

          <Link
            href="/start-project"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[#2360A5] transition-colors hover:text-[#163063]"
          >
            <span>اطلب نطاقاً مخصصاً</span>
            <ArrowLeft className="size-4 transition-transform duration-200 group-hover:-translate-x-1" />
          </Link>
        </div>

        {/* Live Supabase Public Projects OR Turnkey Blueprint Placeholders */}
        {hasLiveProjects ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => {
              const statusMeta = STATUS_META[project.status];
              const metricEntries = Object.entries(project.outcomesMetrics).slice(
                0,
                3
              );

              return (
                <article
                  key={project.id}
                  className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#E2ECF5] bg-white p-6 transition-colors hover:border-[#3488C4] md:p-8"
                >
                  <div
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-1 ${PILLAR_STRIPE_MAP[project.pillarSlug]}`}
                  />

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

                    <h3 className="mt-1.5 text-lg font-bold leading-snug text-[#163063]">
                      {project.title}
                    </h3>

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
                      <span className="text-[#475569]">نطاق تنفيذي موثق</span>
                    )}
                    <Link
                      href={`/start-project?service=${project.pillarSlug}`}
                      className="inline-flex items-center gap-1 font-semibold text-[#2360A5] transition-colors hover:text-[#163063]"
                    >
                      <span>طلب مشروع مماثل</span>
                      <ArrowLeft className="size-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TURNKEY_BLUEPRINTS.map((bp) => (
              <article
                key={bp.code}
                className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#E2ECF5] bg-white p-6 transition-colors hover:border-[#3488C4] md:p-8"
              >
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1 ${PILLAR_STRIPE_MAP[bp.pillarSlug]}`}
                />

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      dir="ltr"
                      className="inline-block whitespace-nowrap rounded-lg border border-[#E2ECF5] bg-[#F2F8FC] px-2.5 py-1 font-mono text-xs font-semibold text-[#163063]"
                    >
                      {bp.code}
                    </span>
                    <span className="inline-flex items-center rounded-full border border-[#47A3B8]/30 bg-[#47A3B8]/10 px-3 py-1 text-xs font-semibold text-[#163063]">
                      قالب انطلاق • {bp.duration}
                    </span>
                  </div>

                  <p className="mt-4 text-xs font-semibold text-[#2360A5]">
                    {PILLAR_LABEL_MAP[bp.pillarSlug]}
                  </p>

                  <h3 className="mt-1.5 text-lg font-bold leading-snug text-[#163063]">
                    {bp.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-[1.65] text-[#475569]">
                    {bp.summary}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#E2ECF5] pt-4 text-xs leading-relaxed text-[#475569]">
                    {bp.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-[#47A3B8]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[#E2ECF5] pt-4">
                  <Link
                    href={`/start-project?blueprint=${bp.code}&service=${bp.pillarSlug}`}
                    className="inline-flex w-full items-center justify-between rounded-xl border border-[#E2ECF5] bg-[#F2F8FC] px-4 py-2.5 text-xs font-semibold text-[#163063] transition-colors hover:border-[#2360A5] hover:bg-[#163063] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4]"
                  >
                    <span>تفعيل هذا النموذج</span>
                    <ArrowLeft className="size-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Featured Digital Knowledge Enabler Product: Marjea */}
        <article className="mt-8 flex flex-col justify-between gap-6 rounded-2xl border border-[#E2ECF5] bg-white p-6 transition-colors hover:border-[#3488C4] md:flex-row md:items-center md:p-8">
          <div className="flex items-start gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-[#E2ECF5] bg-[#F2F8FC] text-[#2360A5]">
              <BookOpenCheck className="size-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full border border-[#2360A5]/20 bg-[#2360A5]/10 px-3 py-0.5 text-xs font-semibold text-[#2360A5]">
                  منتج معرفي رقمي من بناء رواسي العمر
                </span>
                <span
                  dir="ltr"
                  className="inline-block whitespace-nowrap font-mono text-xs font-semibold text-[#475569]"
                >
                  /marjea
                </span>
              </div>
              <h3 className="mt-2 text-xl font-bold text-[#163063]">
                منصة «مرجع الجمعيات»
              </h3>
              <p className="mt-1.5 max-w-2xl text-sm leading-[1.65] text-[#475569]">
                ممكن معرفي رقمي طوّرته رواسي العمر لخدمة منظومة القطاع غير الربحي
                عبر أدلة إجرائية منظّمة ونماذج تطبيقية قابلة للتحميل، بما يعزّز
                سرعة التشغيل وجودة المخرجات بالتكامل مع حاضنة الجمعيات.
              </p>
            </div>
          </div>

          <Link
            href="/marjea"
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl bg-[#163063] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2360A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4] focus-visible:ring-offset-2"
          >
            <span>استكشف مرجع الجمعيات</span>
            <ArrowLeft className="size-4" />
          </Link>
        </article>
      </div>
    </section>
  );
}

export default ProjectsEnablersShowcase;
