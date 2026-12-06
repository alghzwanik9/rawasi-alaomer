"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Search,
  X,
  Building2,
  Users,
  Vote,
  CreditCard,
  HeartHandshake,
  FileText,
  Clock,
  ChevronLeft,
  Sparkles,
  BookOpen,
  Scale,
  Landmark,
  Laptop,
  ShieldCheck,
  Briefcase,
  FolderKanban,
} from "lucide-react";
import {
  Procedure,
  KNOWLEDGE_CATEGORIES,
  QUICK_ACTION_PILLS,
  PROCEDURES_DATA,
} from "@/data/marjeaSeed";
import { UnifiedProcedureCard } from "@/components/marjea/UnifiedProcedureCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface MarjeaClientProps {
  initialProcedures?: Procedure[];
}

function getCategoryIcon(categoryId: string) {
  const iconClass = "size-5 text-[#2360A5]";
  switch (categoryId) {
    case "licensing":
      return <Building2 className={iconClass} />;
    case "governance":
      return <Scale className={iconClass} />;
    case "finance":
      return <CreditCard className={iconClass} />;
    case "fundraising":
      return <HeartHandshake className={iconClass} />;
    case "hr":
      return <Briefcase className={iconClass} />;
    case "projects":
      return <FolderKanban className={iconClass} />;
    case "digital":
      return <Laptop className={iconClass} />;
    case "awqaf":
      return <Landmark className={iconClass} />;
    case "compliance":
      return <ShieldCheck className={iconClass} />;
    default:
      return <BookOpen className={iconClass} />;
  }
}

export function MarjeaClient({
  initialProcedures = PROCEDURES_DATA,
}: MarjeaClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activeProcedureSlug, setActiveProcedureSlug] = useState("agm-meeting");
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Keyboard shortcut Ctrl+K to focus search bar
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const categoryCards = useMemo(
    () => KNOWLEDGE_CATEGORIES.filter((cat) => cat.id !== "all"),
    []
  );

  // Filter procedures based on search query and category
  const filteredProcedures = useMemo(() => {
    return initialProcedures.filter((proc) => {
      const matchesCategory =
        selectedCategory === "all" || proc.categoryId === selectedCategory;

      if (!matchesCategory) return false;

      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase().trim();
      const inTitle = proc.title.toLowerCase().includes(q);
      const inSummary = proc.shortSummary.toLowerCase().includes(q);
      const inDesc = proc.fullDescription.toLowerCase().includes(q);
      const inCode = proc.code.toLowerCase().includes(q);
      const inAuthority = proc.authority.toLowerCase().includes(q);
      const inSteps = proc.steps.some(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q) ||
          s.officialInfo.text.toLowerCase().includes(q) ||
          s.advisoryTip.text.toLowerCase().includes(q)
      );
      const inTemplates = proc.templates.some(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q)
      );

      return (
        inTitle ||
        inSummary ||
        inDesc ||
        inCode ||
        inAuthority ||
        inSteps ||
        inTemplates
      );
    });
  }, [initialProcedures, selectedCategory, searchQuery]);

  const activeProcedure = useMemo(() => {
    const match = filteredProcedures.find(
      (p) => p.slug === activeProcedureSlug
    );
    if (match) return match;
    if (filteredProcedures.length > 0) return filteredProcedures[0];
    return initialProcedures[0];
  }, [filteredProcedures, activeProcedureSlug, initialProcedures]);

  const handleQuickAction = (slug: string) => {
    setActiveProcedureSlug(slug);
    setSelectedCategory("all");
    setSearchQuery("");

    const el = document.getElementById("procedure-view");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory((prev) => (prev === categoryId ? "all" : categoryId));
  };

  const getPillIcon = (slug: string) => {
    const iconClass = "size-4 text-[#2360A5]";
    switch (slug) {
      case "founding-association":
        return <Building2 className={iconClass} />;
      case "agm-meeting":
        return <Users className={iconClass} />;
      case "board-election":
        return <Vote className={iconClass} />;
      case "bank-account-opening":
        return <CreditCard className="size-4 text-[#47A3B8]" />;
      case "ehsan-platform":
        return <HeartHandshake className={iconClass} />;
      case "fundraising-permit":
        return <FileText className={iconClass} />;
      default:
        return <Sparkles className={iconClass} />;
    }
  };

  return (
    <div dir="rtl" className="w-full bg-white">
      {/* Knowledge Base Hero & Search */}
      <section
        className="w-full scroll-mt-24 border-b border-[#E2ECF5] bg-[#F2F8FC]/60 py-16 md:py-24"
        data-purpose="knowledge-base-hero"
      >
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <Badge
            variant="secondary"
            className="mb-6 gap-2 border border-[#3488C4]/20 bg-[#F2F8FC] px-3.5 py-1 text-xs font-semibold text-[#2360A5]"
          >
            <span className="size-1.5 rounded-full bg-[#47A3B8]" />
            المنصة الإجرائية والمعرفية للقطاع غير الربحي
          </Badge>

          <h1 className="text-3xl font-bold leading-[1.25] tracking-tight text-[#163063] md:text-[42px]">
            مرجع الجمعيات
          </h1>
          <p className="mt-2 text-lg font-semibold text-[#2360A5] md:text-xl">
            من السؤال المتكرر... إلى المعرفة المستدامة
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-[15px] font-normal leading-[1.65] text-[#475569] md:text-base">
            دليلك الإجرائي الشامل لتأسيس وتشغيل وحوكمة الجمعيات الأهلية والأوقاف
            في المملكة، وفق أحدث تنظيمات المركز الوطني لتنمية القطاع غير الربحي.
          </p>

          {/* Prominent Search Bar (h-14, #CBD5E1 border, dir="ltr" Ctrl + K badge) */}
          <div className="mx-auto mt-8 max-w-3xl">
            <div className="relative flex h-14 items-center rounded-2xl border border-[#CBD5E1] bg-white px-4 transition-all focus-within:border-[#2360A5] focus-within:ring-2 focus-within:ring-[#3488C4]/30">
              <Search className="size-5 shrink-0 text-[#2360A5]" />

              <input
                ref={searchInputRef}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-full flex-1 bg-transparent px-3 text-[15px] text-[#163063] placeholder:text-[#475569]/65 focus:outline-none md:text-base"
                placeholder="ابحث عن إجراء أو نموذج... مثل: كيف أعقد جمعية عمومية عادية؟"
                type="text"
                aria-label="ابحث في مرجع الجمعيات"
              />

              <div className="flex shrink-0 items-center gap-2">
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="rounded-lg p-1.5 text-[#475569] transition-colors hover:bg-[#F2F8FC] hover:text-[#163063] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4]"
                    title="مسح البحث"
                    aria-label="مسح البحث"
                  >
                    <X className="size-4" />
                  </button>
                )}

                <span
                  dir="ltr"
                  className="hidden whitespace-nowrap rounded-md border border-[#3488C4]/20 bg-[#F2F8FC] px-2.5 py-1 font-mono text-xs font-medium text-[#2360A5] md:inline-block"
                >
                  Ctrl + K
                </span>
              </div>
            </div>
          </div>

          {/* Quick-Start Pills ("ابدأ من هنا") */}
          <div className="mt-8 flex flex-col items-center">
            <span className="mb-4 text-xs font-semibold text-[#475569]">
              ابدأ من هنا — الإجراءات الأكثر طلباً
            </span>
            <div className="flex max-w-4xl flex-wrap items-center justify-center gap-3 md:gap-4">
              {QUICK_ACTION_PILLS.map((pill) => {
                const isActive =
                  selectedCategory === "all" &&
                  !searchQuery &&
                  activeProcedure?.slug === pill.slug;
                return (
                  <button
                    type="button"
                    key={pill.slug}
                    onClick={() => handleQuickAction(pill.slug)}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4] sm:text-sm",
                      isActive
                        ? "border-[#2360A5] bg-[#F2F8FC] text-[#163063]"
                        : "border-[#E2ECF5] bg-white text-[#1E293B] hover:border-[#3488C4] hover:bg-[#F2F8FC]"
                    )}
                  >
                    {getPillIcon(pill.slug)}
                    <span>{pill.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        {/* The 9 Knowledge Category Cards (strict 8px grid: gap-4, p-6) */}
        <section
          aria-label="تصنيفات مرجع الجمعيات"
          className="mb-12 scroll-mt-24"
          data-purpose="category-filters"
        >
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="text-right">
              <h2 className="text-2xl font-bold leading-snug text-[#163063] md:text-3xl">
                تصنيفات المعرفة الإجرائية
              </h2>
              <p className="mt-1.5 text-[15px] font-normal leading-[1.65] text-[#475569]">
                اختر التصنيف التنظيمي لتصفية الأدلة والنماذج المعتمدة
              </p>
            </div>

            <Button
              type="button"
              variant={selectedCategory === "all" ? "default" : "outline"}
              size="default"
              onClick={() => setSelectedCategory("all")}
              className={cn(
                selectedCategory === "all"
                  ? "bg-[#163063] text-white hover:bg-[#2360A5]"
                  : "border-[#CBD5E1] bg-white text-[#163063] hover:bg-[#F2F8FC]"
              )}
            >
              <span>كافة الإجراءات</span>
              <span
                dir="ltr"
                className="inline-block whitespace-nowrap font-mono text-xs tabular-nums"
              >
                ({initialProcedures.length})
              </span>
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categoryCards.map((cat, idx) => {
              const isSelected = selectedCategory === cat.id;
              const count = initialProcedures.filter(
                (p) => p.categoryId === cat.id
              ).length;

              return (
                <button
                  type="button"
                  key={cat.id}
                  onClick={() => handleCategorySelect(cat.id)}
                  aria-pressed={isSelected}
                  className={cn(
                    "group flex items-center justify-between gap-4 rounded-2xl border p-6 text-right transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4]",
                    isSelected
                      ? "border-[#2360A5] bg-[#F2F8FC]"
                      : "border-[#E2ECF5] bg-white hover:border-[#3488C4] hover:bg-[#F2F8FC]"
                  )}
                >
                  <div className="flex items-center gap-4">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[#E2ECF5] bg-[#F2F8FC] transition-colors group-hover:bg-white">
                      {getCategoryIcon(cat.id)}
                    </div>
                    <div>
                      <span
                        dir="ltr"
                        className="inline-block whitespace-nowrap font-mono text-xs font-medium text-[#475569] tabular-nums"
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-0.5 text-base font-semibold text-[#1E293B] transition-colors group-hover:text-[#163063]">
                        {cat.name}
                      </h3>
                    </div>
                  </div>

                  <Badge
                    variant="secondary"
                    className={cn(
                      "shrink-0 border border-[#3488C4]/20 px-2.5 py-0.5 font-mono text-xs font-semibold tabular-nums",
                      isSelected
                        ? "bg-[#163063] text-white"
                        : "bg-[#F2F8FC] text-[#2360A5]"
                    )}
                  >
                    <span dir="ltr" className="inline-block whitespace-nowrap">
                      {count}
                    </span>
                  </Badge>
                </button>
              );
            })}
          </div>
        </section>

        {/* Matching Procedures Switcher */}
        {filteredProcedures.length > 1 && (
          <div className="mb-10 rounded-2xl border border-[#E2ECF5] bg-[#F2F8FC]/60 p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <span className="flex items-center gap-2 text-sm font-semibold text-[#163063]">
                <BookOpen className="size-4 text-[#2360A5]" />
                <span>
                  الإجراءات المتاحة (
                  <span
                    dir="ltr"
                    className="inline-block whitespace-nowrap font-mono"
                  >
                    {filteredProcedures.length}
                  </span>
                  )
                </span>
              </span>
              <span className="text-xs text-[#475569]">
                اختر الإجراء لعرض خطواته ونماذجه المعتمدة أدناه
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProcedures.map((proc) => {
                const isSelected = activeProcedure?.slug === proc.slug;
                return (
                  <button
                    type="button"
                    key={proc.slug}
                    onClick={() => setActiveProcedureSlug(proc.slug)}
                    className={cn(
                      "flex flex-col justify-between rounded-2xl border p-5 text-right transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4]",
                      isSelected
                        ? "border-[#2360A5] bg-white ring-1 ring-[#2360A5]/25"
                        : "border-[#E2ECF5] bg-white hover:border-[#3488C4] hover:bg-[#F2F8FC]/60"
                    )}
                  >
                    <div>
                      <div className="mb-2 flex items-center justify-between gap-2 text-xs">
                        <span
                          dir="ltr"
                          className="inline-block whitespace-nowrap font-mono font-semibold text-[#475569]"
                        >
                          {proc.code}
                        </span>
                        <span className="inline-flex items-center gap-1 font-medium text-[#2360A5]">
                          <Clock className="size-3.5" />
                          {proc.expectedTime}
                        </span>
                      </div>
                      <h4 className="text-sm font-semibold leading-snug text-[#1E293B]">
                        {proc.title}
                      </h4>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#475569]">
                        {proc.shortSummary}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#E2ECF5] pt-3 text-xs">
                      <span className="font-medium text-[#2360A5]">
                        <span
                          dir="ltr"
                          className="inline-block whitespace-nowrap font-mono"
                        >
                          {proc.templates.length}
                        </span>{" "}
                        نماذج جاهزة
                      </span>
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 font-semibold",
                          isSelected ? "text-[#163063]" : "text-[#475569]"
                        )}
                      >
                        {isSelected ? "معروض حالياً" : "عرض الإجراء"}
                        <ChevronLeft className="size-3.5" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Empty State or Active Unified Procedure Card */}
        {filteredProcedures.length === 0 ? (
          <div className="rounded-2xl border border-[#E2ECF5] bg-white px-6 py-16 text-center">
            <Search className="mx-auto mb-4 size-10 text-[#3488C4]" />
            <h3 className="text-lg font-semibold text-[#1E293B] md:text-xl">
              {searchQuery
                ? `لم نعثر على نتائج مطابقة لبحثك «${searchQuery}»`
                : "لا توجد إجراءات منشورة في هذا التصنيف حالياً"}
            </h3>
            <p className="mx-auto mt-2 max-w-md text-[15px] leading-[1.65] text-[#475569]">
              جرّب استخدام كلمات مفتاحية أخرى مثل «تأسيس»، «حوكمة»، «حساب بنكي»،
              أو استعرض كافة الإجراءات المتاحة.
            </p>
            <Button
              type="button"
              size="lg"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
              }}
              className="mt-6 bg-[#163063] text-white hover:bg-[#2360A5]"
            >
              عرض كافة إجراءات المرجع
            </Button>
          </div>
        ) : (
          <>
            {/* Breadcrumb Hierarchy */}
            <nav
              aria-label="مسار التصفح"
              className="mb-6 flex text-xs text-[#475569] sm:text-sm"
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
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory("all");
                      setSearchQuery("");
                    }}
                    className="font-medium transition-colors hover:text-[#163063]"
                  >
                    مرجع الجمعيات
                  </button>
                </li>
                <li className="text-[#CBD5E1]">/</li>
                <li>
                  <span>{activeProcedure.category}</span>
                </li>
                <li className="text-[#CBD5E1]">/</li>
                <li
                  aria-current="page"
                  className="max-w-[260px] truncate font-semibold text-[#163063] sm:max-w-none"
                >
                  {activeProcedure.title}
                </li>
              </ol>
            </nav>

            <UnifiedProcedureCard
              procedure={activeProcedure}
              isStandalone={false}
            />
          </>
        )}
      </main>
    </div>
  );
}
