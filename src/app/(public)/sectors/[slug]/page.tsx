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
import { OFFICIAL_SERVICES, LEGACY_SECTORS_MAP, SectorDetail } from "@/data/siteContent";

interface SectorPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const primaryParams = OFFICIAL_SERVICES.map((s) => ({ slug: s.slug }));
  const legacyParams = Object.keys(LEGACY_SECTORS_MAP).map((slug) => ({ slug }));
  return [...primaryParams, ...legacyParams];
}

function findService(slug: string): SectorDetail | undefined {
  return (
    OFFICIAL_SERVICES.find((s) => s.slug === slug) ||
    LEGACY_SECTORS_MAP[slug]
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
  switch (slug) {
    case "project-design":
    case "contracting":
      return <FileSpreadsheet className="w-8 h-8 text-[#163063]" />;
    case "studies-budgets":
    case "supply":
      return <Calculator className="w-8 h-8 text-[#2360A5]" />;
    case "documentation-opportunities":
    case "tech":
      return <FolderCheck className="w-8 h-8 text-[#3488C4]" />;
    case "monitoring-evaluation":
    case "operations":
      return <Activity className="w-8 h-8 text-[#2360A5]" />;
    case "project-closure":
    case "community":
      return <CheckCircle2 className="w-8 h-8 text-[#47A3B8]" />;
    case "association-services":
      return <HeartHandshake className="w-8 h-8 text-[#163063]" />;
    default:
      return <Layers className="w-8 h-8 text-[#163063]" />;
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
    <div className="w-full bg-white font-arabic">
      {/* Breadcrumb & Hero */}
      <section className="hero-pattern border-b border-[#E2ECF5] py-12 lg:py-20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="مسار التصفح"
            className="flex items-center justify-between mb-8 text-xs sm:text-sm text-[#526071]"
          >
            <ol className="inline-flex items-center space-x-reverse space-x-2">
              <li>
                <Link href="/" className="hover:text-[#163063]">
                  الرئيسية
                </Link>
              </li>
              <li>/</li>
              <li>
                <Link href="/sectors" className="hover:text-[#163063]">
                  خدماتنا الست المعتمدة
                </Link>
              </li>
              <li>/</li>
              <li className="font-bold text-[#163063]">{sector.title}</li>
            </ol>

            <Link
              href="/sectors"
              className="hidden sm:inline-flex items-center gap-1.5 font-bold text-[#2360A5] hover:text-[#163063]"
            >
              <ArrowRight className="w-4 h-4" />
              <span>كافة الخدمات</span>
            </Link>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-right">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-3">
                <div className="w-16 h-16 rounded-2xl bg-white border border-[#E2ECF5] shadow-xs flex items-center justify-center">
                  {getServiceIcon(sector.slug)}
                </div>
                <div>
                  <span className="inline-block text-xs font-bold px-3 py-1 rounded-full bg-white border border-[#E2ECF5] text-[#2360A5]">
                    الخدمة {sector.number} • {sector.badgeText}
                  </span>
                </div>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#163063] leading-tight">
                {sector.title}
              </h1>
              {sector.enTitle && (
                <p className="text-sm sm:text-base text-[#2360A5] font-semibold" dir="ltr">
                  {sector.enTitle}
                </p>
              )}
              <p className="text-lg sm:text-xl font-semibold text-[#3488C4]">
                {sector.subtitle}
              </p>
              <p className="text-sm sm:text-base text-[#526071] leading-relaxed max-w-3xl font-normal">
                {sector.fullDescription}
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="bg-white rounded-2xl border-2 border-[#2360A5]/25 p-6 shadow-md space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold text-[#47A3B8]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>التزام مستوى الخدمة المعتمد</span>
                </div>
                <p className="text-sm font-bold text-[#163063] leading-relaxed">
                  {sector.slaHighlight}
                </p>
                <Link
                  href={`/start-project?service=${sector.slug}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#163063] hover:bg-[#2360A5] text-white font-bold text-sm shadow-sm transition-all group"
                >
                  <span>اطلب هذه الخدمة الآن</span>
                  <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scope, Deliverables, Target Beneficiaries */}
      <section className="py-16 lg:py-20 border-b border-[#E2ECF5]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14 text-right">
          {/* Scope & Beneficiaries */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-[#F2F8FC] rounded-3xl p-8 border border-[#E2ECF5]">
              <h2 className="text-2xl font-bold leading-tight text-[#163063] mb-6 flex items-center gap-2.5">
                <Layers className="w-6 h-6 text-[#2360A5]" />
                <span>نطاق العمل والخدمات التفصيلية</span>
              </h2>
              <ul className="space-y-3.5">
                {sector.scope.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#47A3B8] shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base text-[#163063] font-medium leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 bg-white rounded-3xl p-8 border border-[#E2ECF5] shadow-xs flex flex-col justify-between">
              <div>
                <h2 className="text-2xl font-bold leading-tight text-[#163063] mb-6 flex items-center gap-2.5">
                  <Users className="w-6 h-6 text-[#3488C4]" />
                  <span>الجهات المستفيدة من الخدمة</span>
                </h2>
                <ul className="space-y-4">
                  {sector.beneficiaries.map((ben) => (
                    <li
                      key={ben}
                      className="p-3.5 rounded-xl bg-[#F2F8FC] border border-[#E2ECF5] text-sm font-semibold text-[#163063]"
                    >
                      {ben}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-[#E2ECF5] flex flex-wrap gap-2">
                {sector.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-bold bg-[#F2F8FC] text-[#2360A5] px-3 py-1 rounded-lg border border-[#E2ECF5]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Deliverables */}
          <div>
            <div className="mb-8">
              <span className="text-xs font-bold text-[#47A3B8]">
                الوضوح والالتزام قبل التنفيذ
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-[#163063] mt-1 flex items-center gap-2.5">
                <FileCheck2 className="w-7 h-7 text-[#2360A5]" />
                <span>المخرجات والوثائق المسلمة للشريك</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {sector.deliverables.map((del, idx) => (
                <div
                  key={del.title}
                  className="p-6 rounded-2xl bg-white border border-[#E2ECF5] shadow-xs hover:border-[#3488C4]/50 transition-all"
                >
                  <span className="inline-flex w-8 h-8 rounded-lg bg-[#163063] text-white text-xs font-bold items-center justify-center mb-4">
                    0{idx + 1}
                  </span>
                  <h3 className="text-base font-semibold text-[#163063] mb-2">
                    {del.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#526071] leading-relaxed">
                    {del.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Other Services Navigation */}
      <section className="py-14 bg-[#F2F8FC]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 text-right">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-[#163063]">
              استكشف خدماتنا المعتمدة الأخرى
            </h3>
            <Link
              href={`/start-project?service=${sector.slug}`}
              className="text-xs sm:text-sm font-bold text-[#2360A5] hover:underline"
            >
              اطلب هذه الخدمة الآن ←
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                href={`/sectors/${other.slug}`}
                className="p-5 rounded-2xl bg-white border border-[#E2ECF5] hover:border-[#2360A5] transition-all flex flex-col justify-between group"
              >
                <div>
                  <span className="text-xs font-semibold text-[#3488C4]">
                    الخدمة {other.number}
                  </span>
                  <h4 className="text-sm font-bold text-[#163063] group-hover:text-[#2360A5] mt-1 mb-2 leading-snug">
                    {other.title}
                  </h4>
                </div>
                <span className="text-xs font-bold text-[#2360A5] flex items-center gap-1 mt-2">
                  <span>استعراض الخدمة</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
