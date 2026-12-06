import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, Clock, ChevronLeft } from "lucide-react";
import { PROCEDURES_DATA } from "@/data/marjeaSeed";
import { UnifiedProcedureCard } from "@/components/marjea/UnifiedProcedureCard";
import { Separator } from "@/components/ui/separator";

interface GuidePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return PROCEDURES_DATA.map((procedure) => ({
    slug: procedure.slug,
  }));
}

export async function generateMetadata({
  params,
}: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const procedure = PROCEDURES_DATA.find((p) => p.slug === slug);

  if (!procedure) {
    return {
      title: "الإجراء غير موجود | مرجع الجمعيات",
    };
  }

  return {
    title: `${procedure.title} | مرجع الجمعيات - رواسي العمر`,
    description: procedure.shortSummary,
    keywords: [
      procedure.title,
      procedure.category,
      procedure.code,
      procedure.authority,
      "مرجع الجمعيات",
      "رواسي العمر",
    ],
  };
}

export default async function ProcedureGuidePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const procedure = PROCEDURES_DATA.find((p) => p.slug === slug);

  if (!procedure) {
    notFound();
  }

  const relatedProcedures = PROCEDURES_DATA.filter(
    (p) => p.slug !== procedure.slug
  ).slice(0, 3);

  return (
    <div dir="rtl" className="w-full bg-white py-10 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Navigation & Breadcrumb Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#E2ECF5] pb-5 sm:flex-row sm:items-center">
          <nav
            aria-label="مسار التصفح"
            className="text-xs text-[#475569] sm:text-sm"
          >
            <ol className="inline-flex flex-wrap items-center gap-2">
              <li>
                <Link
                  href="/"
                  className="transition-colors hover:text-[#163063]"
                >
                  الرئيسية
                </Link>
              </li>
              <li className="text-[#CBD5E1]">/</li>
              <li>
                <Link
                  href="/marjea"
                  className="transition-colors hover:text-[#163063]"
                >
                  مرجع الجمعيات
                </Link>
              </li>
              <li className="text-[#CBD5E1]">/</li>
              <li>
                <span>{procedure.category}</span>
              </li>
              <li className="text-[#CBD5E1]">/</li>
              <li
                aria-current="page"
                className="max-w-[240px] truncate font-semibold text-[#163063] sm:max-w-none"
              >
                {procedure.title}
              </li>
            </ol>
          </nav>

          <Link
            href="/marjea"
            className="inline-flex items-center gap-1.5 self-start text-xs font-semibold text-[#2360A5] transition-colors hover:text-[#163063] sm:self-auto sm:text-sm"
          >
            <ArrowRight className="size-4" />
            <span>العودة إلى مرجع الجمعيات</span>
          </Link>
        </div>

        {/* Full Unified Procedure Card */}
        <UnifiedProcedureCard procedure={procedure} isStandalone={true} />

        {/* Related Procedures Section */}
        {relatedProcedures.length > 0 && (
          <section className="mt-16 scroll-mt-24">
            <Separator className="mb-12 bg-[#E2ECF5]" />
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div className="text-right">
                <h2 className="flex items-center gap-2 text-2xl font-bold leading-snug text-[#163063] md:text-3xl">
                  <BookOpen className="size-6 text-[#2360A5]" />
                  <span>إجراءات ذات صلة في مرجع الجمعيات</span>
                </h2>
                <p className="mt-1.5 text-[15px] font-normal leading-[1.65] text-[#475569]">
                  استكشف أدلة إجرائية إضافية يحتاجها قادة ومسؤولو الجمعيات
                  الأهلية
                </p>
              </div>
              <Link
                href="/marjea"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#2360A5] transition-colors hover:text-[#163063]"
              >
                <span>استعراض كل الإجراءات</span>
                <ChevronLeft className="size-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {relatedProcedures.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/marjea/guide/${rel.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-[#E2ECF5] bg-white p-6 text-right transition-all duration-200 hover:border-[#3488C4] hover:bg-[#F2F8FC]/40"
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2 text-xs">
                      <span
                        dir="ltr"
                        className="inline-block whitespace-nowrap font-mono font-semibold text-[#475569]"
                      >
                        {rel.code}
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium text-[#2360A5]">
                        <Clock className="size-3.5" />
                        {rel.expectedTime}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold leading-snug text-[#1E293B] transition-colors group-hover:text-[#163063]">
                      {rel.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-[1.65] text-[#475569]">
                      {rel.shortSummary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#E2ECF5] pt-4 text-xs">
                    <span className="text-[#475569]">
                      <span
                        dir="ltr"
                        className="inline-block whitespace-nowrap font-mono font-semibold text-[#163063]"
                      >
                        {rel.templates.length}
                      </span>{" "}
                      نماذج جاهزة
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#2360A5]">
                      <span>عرض الإجراء</span>
                      <ChevronLeft className="size-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
