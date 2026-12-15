import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "القطاع غير الربحي | الشراكة التنفيذية - رواسي العمر",
  description:
    "شريك تنفيذي ومساند لحاضنة الجمعيات لتنمية المنظمات غير الربحية، لتطوير وتنفيذ المشاريع وبرامج الأثر بأعلى معايير الجودة والاستدامة.",
};

const NONPROFIT_PILLARS = [
  {
    index: "01",
    title: "الاستراتيجية وبرامج الأثر",
    desc: "تحويل البرامج والمبادرات التنموية إلى مشاريع تنفيذية واضحة النطاق والمؤشرات وقابلة للقياس والتحقق.",
  },
  {
    index: "02",
    title: "بناء القدرات والتطوع",
    desc: "تنظيم تشغيل الفرق والمبادرات التطوعية والميدانية ورفع كفاءة التنفيذ التشغيلي للمشاريع المجتمعية.",
  },
  {
    index: "03",
    title: "التقنية وقياس الأثر",
    desc: "بناء الأنظمة الرقمية الداعمة للمبادرات وتوثيق المخرجات وقياس العائد الاجتماعي بعد التنفيذ.",
  },
];

const ROLE_CLARITY = [
  {
    index: "01",
    party: "حاضنة الجمعيات",
    role: "تتولى شؤون الجمعيات الأهلية من التأسيس والترخيص والحوكمة واللوائح الإجرائية.",
  },
  {
    index: "02",
    party: "رواسي العمر (الشريك التنفيذي)",
    role: "تتولى تطوير وتصميم وتنفيذ المشاريع والمبادرات وبرامج الأثر من دراسة الاحتياج حتى الإغلاق.",
  },
];

export default function NonProfitPortalPage() {
  return (
    <div dir="rtl" className="w-full bg-white text-[#163063]">
      {/* Hero */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs font-semibold text-[#47A3B8]">
            القطاع غير الربحي — الشراكة التنفيذية
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight text-[#163063] md:text-5xl">
            نخدم الجمعيات كما نخدم{" "}
            <span className="text-[#47A3B8]">المشاريع.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#526071]">
            تعمل رواسي العمر كشريك تنفيذي ومساند لحاضنة الجمعيات لتنمية المنظمات
            غير الربحية؛ حيث تختص الحاضنة بشؤون الجمعيات والتمكين المؤسسي،
            ونتولى في رواسي العمر تطوير وتنفيذ المشاريع والمبادرات وبرامج الأثر.
          </p>

          <div className="mt-8">
            <Link
              href="/start-project?entity=charity"
              className="inline-flex items-center gap-2.5 rounded-xl bg-[#163063] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#2360A5]"
            >
              <span>حدثنا عن مشروعك</span>
              <ArrowLeft className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Role Clarity & Partnership */}
      <section className="border-y border-[#E2ECF5] bg-[#F2F8FC] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E2ECF5] bg-white px-4 py-1.5 text-sm text-[#163063]">
            <span className="size-1.5 shrink-0 rounded-full bg-[#47A3B8]" />
            <span>
              شريك تنفيذي ومساند لحاضنة الجمعيات لتنمية المنظمات غير الربحية
            </span>
          </div>

          <h2 className="mt-6 text-2xl font-bold text-[#163063] md:text-3xl">
            تكامل واضح.{" "}
            <span className="text-[#47A3B8]">مسار تنفيذي موحد.</span>
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {ROLE_CLARITY.map((item) => (
              <div
                key={item.index}
                className="border-r border-[#E2ECF5] py-1 pr-6"
              >
                <span
                  dir="ltr"
                  className="inline-block whitespace-nowrap font-mono text-xs font-semibold text-[#47A3B8]"
                >
                  {item.index}
                </span>
                <h3 className="mt-2 text-lg font-bold text-[#163063]">
                  {item.party}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-[#526071]">
                  {item.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3 Pillars */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-2xl font-bold text-[#163063] md:text-3xl">
            مجالات التنفيذ في{" "}
            <span className="text-[#47A3B8]">المبادرات المجتمعية.</span>
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {NONPROFIT_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="border-r border-[#E2ECF5] py-1 pr-6"
              >
                <span
                  dir="ltr"
                  className="inline-block whitespace-nowrap font-mono text-xs font-semibold text-[#47A3B8]"
                >
                  {pillar.index}
                </span>
                <h3 className="mt-2 text-lg font-bold text-[#163063]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#526071]">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Navy CTA */}
      <section className="bg-[#163063] py-20 text-center md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            حدثنا عن <span className="text-[#47A3B8]">مشروعك.</span>
          </h2>
          <div className="mt-8">
            <Link
              href="/start-project?entity=charity"
              className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 font-bold text-[#163063] transition-colors hover:bg-[#F2F8FC]"
            >
              تواصل معنا
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
