import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  FileSpreadsheet,
  Calculator,
  FolderCheck,
  Activity,
  CheckCircle2,
  HeartHandshake,
  Layers,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Users,
  FileCheck2,
} from "lucide-react";
import {
  OFFICIAL_SERVICES,
  LEGACY_SECTORS_MAP,
  SectorDetail,
} from "@/data/siteContent";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

interface SectorPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const primaryParams = OFFICIAL_SERVICES.map((s) => ({ slug: s.slug }));
  const legacyParams = Object.keys(LEGACY_SECTORS_MAP).map((slug) => ({
    slug,
  }));
  return [...primaryParams, ...legacyParams];
}

function findService(slug: string): SectorDetail | undefined {
  return (
    OFFICIAL_SERVICES.find((s) => s.slug === slug) || LEGACY_SECTORS_MAP[slug]
  );
}

export async function generateMetadata({
  params,
}: SectorPageProps): Promise<Metadata> {
  const { slug } = await params;
  const sector = findService(slug);

  if (!sector) {
    return {
      title: "الخدمة غير موجودة | رواسي العمر",
    };
  }

  return {
    title: `${sector.title} | خدمات رواسي العمر المعتمدة`,
    description: sector.summary,
  };
}

function getServiceIcon(slug: string) {
  const iconClass = "size-6 text-[#2360A5]";
  switch (slug) {
    case "project-design":
    case "contracting":
      return <FileSpreadsheet className={iconClass} />;
    case "studies-budgets":
    case "supply":
      return <Calculator className={iconClass} />;
    case "documentation-opportunities":
    case "tech":
      return <FolderCheck className={iconClass} />;
    case "monitoring-evaluation":
    case "operations":
      return <Activity className={iconClass} />;
    case "project-closure":
    case "community":
      return <CheckCircle2 className={iconClass} />;
    case "association-services":
      return <HeartHandshake className={iconClass} />;
    default:
      return <Layers className={iconClass} />;
  }
}

export default async function SectorDetailPage({ params }: SectorPageProps) {
  const { slug } = await params;
  const sector = findService(slug);

  if (!sector) {
    notFound();
  }

  const otherServices = OFFICIAL_SERVICES.filter((s) => s.slug !== sector.slug);

  return (
    <div dir="rtl" className="w-full bg-white">
      {/* Breadcrumb & Hero */}
      <section className="w-full scroll-mt-24 border-b border-[#E2ECF5] bg-[#F2F8FC]/60 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="مسار التصفح"
            className="mb-8 flex items-center justify-between text-xs text-[#475569] sm:text-sm"
          >
            <ol className="inline-flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="transition-colors hover:text-[#163063]">
                  الرئيسية
                </Link>
              </li>
              <li className="text-[#CBD5E1]">/</li>
              <li>
                <Link
                  href="/sectors"
                  className="transition-colors hover:text-[#163063]"
                >
                  خدماتنا الست المعتمدة
                </Link>
              </li>
              <li className="text-[#CBD5E1]">/</li>
              <li className="font-semibold text-[#163063]">{sector.title}</li>
            </ol>

            <Link
              href="/sectors"
              className="hidden items-center gap-1.5 font-semibold text-[#2360A5] transition-colors hover:text-[#163063] sm:inline-flex"
            >
              <ArrowRight className="size-4" />
              <span>كافة الخدمات</span>
            </Link>
          </nav>

          <div className="grid grid-cols-1 items-center gap-8 text-right lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex size-12 items-center justify-center rounded-xl border border-[#E2ECF5] bg-white">
                  {getServiceIcon(sector.slug)}
                </div>
                <Badge
                  variant="secondary"
                  className="border border-[#3488C4]/20 bg-[#F2F8FC] px-3 py-1 text-xs font-semibold text-[#2360A5]"
                >
                  <span>الخدمة</span>{" "}
                  <span
                    dir="ltr"
                    className="inline-block whitespace-nowrap font-mono"
                  >
                    {sector.number}
                  </span>
                  <span className="mx-1">•</span>
                  <span>{sector.badgeText}</span>
                </Badge>
              </div>

              <h1 className="text-3xl font-bold leading-[1.25] tracking-tight text-[#163063] md:text-[42px]">
                {sector.title}
              </h1>

              {sector.enTitle && (
                <p
                  dir="ltr"
                  className="text-right font-sans text-sm font-medium text-[#2360A5]"
                >
                  {sector.enTitle}
                </p>
              )}

              <p className="text-lg font-semibold text-[#1E293B] md:text-xl">
                {sector.subtitle}
              </p>

              <p className="max-w-3xl text-[15px] font-normal leading-[1.65] text-[#475569] md:text-base">
                {sector.fullDescription}
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="space-y-4 rounded-2xl border border-[#E2ECF5] bg-white p-6 md:p-8">
                <Badge
                  variant="secondary"
                  className="gap-1.5 border border-[#3488C4]/20 bg-[#F2F8FC] px-3 py-1 text-xs font-semibold text-[#2360A5]"
                >
                  <ShieldCheck className="size-3.5 text-[#47A3B8]" />
                  التزام مستوى الخدمة المعتمد
                </Badge>
                <p className="text-[15px] font-medium leading-[1.65] text-[#1E293B] md:text-base">
                  {sector.slaHighlight}
                </p>
                <Button
                  asChild
                  size="xl"
                  className="w-full justify-center bg-[#163063] text-white hover:bg-[#2360A5]"
                >
                  <Link href={`/start-project?service=${sector.slug}`}>
                    <span>ابدأ مشروعك</span>
                    <ArrowLeft className="size-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scope, Deliverables, Target Beneficiaries */}
      <section className="w-full scroll-mt-24 border-b border-[#E2ECF5] bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl space-y-16 px-4 text-right sm:px-6 lg:px-8">
          {/* Scope & Beneficiaries */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
            <article className="rounded-2xl border border-[#E2ECF5] bg-white p-6 transition-all duration-200 hover:border-[#3488C4] md:p-8 lg:col-span-7">
              <h2 className="mb-6 flex items-center gap-2.5 text-2xl font-bold leading-snug text-[#163063] md:text-3xl">
                <Layers className="size-6 shrink-0 text-[#2360A5]" />
                <span>نطاق العمل والخدمات التفصيلية</span>
              </h2>
              <ul className="space-y-3.5">
                {sector.scope.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[15px] font-normal leading-[1.65] text-[#475569] md:text-base"
                  >
                    <CheckCircle2 className="mt-1 size-4 shrink-0 text-[#47A3B8]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="flex flex-col justify-between rounded-2xl border border-[#E2ECF5] bg-white p-6 transition-all duration-200 hover:border-[#3488C4] md:p-8 lg:col-span-5">
              <div>
                <h2 className="mb-6 flex items-center gap-2.5 text-2xl font-bold leading-snug text-[#163063] md:text-3xl">
                  <Users className="size-6 shrink-0 text-[#2360A5]" />
                  <span>الجهات المستفيدة</span>
                </h2>
                <ul className="space-y-3">
                  {sector.beneficiaries.map((ben) => (
                    <li
                      key={ben}
                      className="rounded-xl border border-[#E2ECF5] bg-[#F2F8FC]/60 p-4 text-[15px] font-medium leading-[1.65] text-[#1E293B]"
                    >
                      {ben}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <Separator className="mb-5 bg-[#E2ECF5]" />
                <div className="flex flex-wrap gap-2">
                  {sector.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="rounded-md border border-[#3488C4]/20 bg-[#F2F8FC] px-2.5 py-0.5 text-xs font-medium text-[#2360A5]"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </article>
          </div>

          {/* Deliverables */}
          <div>
            <div className="mb-8">
              <Badge
                variant="secondary"
                className="border border-[#3488C4]/20 bg-[#F2F8FC] px-3 py-1 text-xs font-semibold text-[#2360A5]"
              >
                الوضوح والالتزام قبل التنفيذ
              </Badge>
              <h2 className="mt-3 flex items-center gap-2.5 text-2xl font-bold leading-snug text-[#163063] md:text-3xl">
                <FileCheck2 className="size-6 shrink-0 text-[#2360A5]" />
                <span>المخرجات والوثائق المسلمة للشريك</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {sector.deliverables.map((del, idx) => (
                <article
                  key={del.title}
                  className="rounded-2xl border border-[#E2ECF5] bg-white p-6 transition-all duration-200 hover:border-[#3488C4] md:p-8"
                >
                  <span
                    dir="ltr"
                    className="mb-4 inline-flex size-9 items-center justify-center whitespace-nowrap rounded-lg border border-[#3488C4]/20 bg-[#F2F8FC] font-mono text-xs font-bold text-[#2360A5] tabular-nums"
                  >
                    0{idx + 1}
                  </span>
                  <h3 className="text-lg font-semibold text-[#1E293B] md:text-xl">
                    {del.title}
                  </h3>
                  <p className="mt-2 text-[15px] font-normal leading-[1.65] text-[#475569]">
                    {del.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Other Services Navigation */}
      <section className="w-full scroll-mt-24 bg-[#F2F8FC]/60 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 text-right sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-bold leading-snug text-[#163063] md:text-3xl">
              استكشف خدماتنا المعتمدة الأخرى
            </h2>
            <Button
              asChild
              variant="outline"
              size="default"
              className="border-[#CBD5E1] bg-white text-[#163063] hover:bg-[#F2F8FC]"
            >
              <Link href={`/start-project?service=${sector.slug}`}>
                <span>اطلب هذه الخدمة</span>
                <ArrowLeft className="size-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                href={`/sectors/${other.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#E2ECF5] bg-white p-6 transition-all duration-200 hover:border-[#3488C4]"
              >
                <div>
                  <span className="text-xs font-semibold text-[#2360A5]">
                    الخدمة{" "}
                    <span
                      dir="ltr"
                      className="inline-block whitespace-nowrap font-mono"
                    >
                      {other.number}
                    </span>
                  </span>
                  <h3 className="mt-2 text-base font-semibold leading-snug text-[#1E293B] transition-colors group-hover:text-[#163063]">
                    {other.title}
                  </h3>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#2360A5]">
                  <span>استعراض الخدمة</span>
                  <ArrowLeft className="size-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
