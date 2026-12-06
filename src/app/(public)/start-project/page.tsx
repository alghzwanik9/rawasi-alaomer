import { Suspense } from "react";
import { Metadata } from "next";
import { ProjectWizard } from "@/components/public/ProjectWizard";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = {
  title: "ابدأ مشروعك | معالج تأهيل ودراسة المشاريع - رواسي العمر",
  description:
    "معالج تفاعلي لتأهيل ودراسة المشاريع للجمعيات الأهلية، الأوقاف، والقطاع الخاص بالمملكة. حدد نوع كيانكم ومسارات الإسناد المطلوبة لتحصل على رقم مرجعي وخطة تنفيذية متكاملة.",
  keywords: [
    "ابدأ مشروعك",
    "تأهيل المشاريع",
    "رواسي العمر",
    "حوكمة جمعيات",
    "مقاولات أوقاف",
    "استشارات غير ربحية",
    "تسليم مفتاح",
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
