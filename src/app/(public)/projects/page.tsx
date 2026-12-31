import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PublicProjectsCatalog } from "@/components/public/PublicProjectsCatalog";
import { getPublicShowcaseProjects } from "@/lib/publicProjects";

export const metadata: Metadata = {
  title: "مشاريعنا | رواسي العمر",
  description:
    "استعرض قائمة مشاريع رواسي العمر المنفذة وقيد التنفيذ ومؤشرات الأثر والنتائج الموثقة.",
};

export default async function PublicProjectsPage() {
  const projects = await getPublicShowcaseProjects(50);

  return (
    <div dir="rtl" className="w-full bg-white text-[#163063]">
      {/* Hero */}
      <section className="border-b border-[#E2ECF5] bg-gradient-to-b from-white to-[#F2F8FC]/60 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#47A3B8] sm:text-sm">
            أعمالنا وممكناتنا المنفذة
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight text-[#163063] md:text-5xl">
            مشاريعنا <span className="text-[#47A3B8]">وأثرنا.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-[1.65] text-[#475569]">
            مشاريع ومبادرات تقنية وتنفيذية منشورة مباشرة من لوحة تحكم رواسي
            العمر، تعرض نطاق الإنجاز ومؤشرات الأثر الموثقة عبر ركائزنا الأربع.
          </p>
        </div>
      </section>

      {/* Catalog */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PublicProjectsCatalog projects={projects} />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#163063] py-20 text-center md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            هل لديك مشروع ترغب في{" "}
            <span className="text-[#47A3B8]">تنفيذه؟</span>
          </h2>
          <div className="mt-8">
            <Link
              href="/start-project"
              className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-3 font-bold text-[#163063] transition-colors hover:bg-[#F2F8FC]"
            >
              <span>تواصل معنا</span>
              <ArrowLeft className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
