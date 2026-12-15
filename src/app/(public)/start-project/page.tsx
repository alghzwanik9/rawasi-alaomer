import { Suspense } from "react";
import { Metadata } from "next";
import { ProjectWizard } from "@/components/public/ProjectWizard";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = {
  title: "حدثنا عن مشروعك | رواسي العمر",
  description:
    "نموذج تأهيل ودراسة المشاريع للجهات غير الربحية والأوقاف والقطاع الخاص بالمملكة عبر مساري التقنية والحلول الرقمية والمشاريع المجتمعية.",
  keywords: [
    "تواصل معنا",
    "تأهيل المشاريع",
    "رواسي العمر",
    "التقنية والحلول الرقمية",
    "المشاريع المجتمعية",
    "برامج الأثر",
  ],
};

function WizardLoading() {
  return (
    <div
      dir="rtl"
      className="mx-auto flex min-h-[600px] max-w-7xl flex-col items-center justify-center gap-4 bg-white px-4 py-16 sm:px-6 lg:px-8"
    >
      <Skeleton className="h-10 w-64 rounded-xl bg-[#F2F8FC]" />
      <Skeleton className="h-4 w-80 rounded-lg bg-[#F2F8FC]" />
      <span className="text-sm font-semibold text-[#163063]">
        جاري تحميل معالج تأهيل المشروع...
      </span>
    </div>
  );
}

export default function StartProjectPage() {
  return (
    <Suspense fallback={<WizardLoading />}>
      <ProjectWizard />
    </Suspense>
  );
}
