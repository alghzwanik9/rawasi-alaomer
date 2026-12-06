"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { BrandLogo } from "@/components/BrandLogo";
import {
  ShieldCheck,
  ArrowLeft,
  Lock,
  Mail,
  ArrowRight,
  Briefcase,
  FileText,
  Scale,
  AlertCircle,
  CheckCircle2,
  KeyRound,
} from "lucide-react";
import {
  DEMO_STAFF_PASSWORD,
  DEMO_USERS,
  RoleId,
  signInAsRole,
  signInWithEmailPassword,
} from "@/data/portalAuth";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const QUICK_ROLES: {
  id: RoleId;
  title: string;
  tag: string;
  email: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: "super_admin",
    title: "المدير العام",
    tag: "super_admin",
    email: "ceo@rawasialomar.sa",
    icon: ShieldCheck,
  },
  {
    id: "sector_manager",
    title: "مدير قطاع / مبيعات",
    tag: "sector_manager",
    email: "f.harbi@rawasialomar.sa",
    icon: Briefcase,
  },
  {
    id: "marjea_editor",
    title: "محرر المعرفة",
    tag: "maker",
    email: "n.qahtani@rawasialomar.sa",
    icon: FileText,
  },
  {
    id: "governance_reviewer",
    title: "مراجع الحوكمة",
    tag: "checker",
    email: "a.ghamdi@rawasialomar.sa",
    icon: Scale,
  },
];

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawRedirect = searchParams.get("redirectTo") || "/dashboard";
  const redirectTo =
    rawRedirect.startsWith("/") && !rawRedirect.startsWith("//")
      ? rawRedirect
      : "/dashboard";
  const urlError = searchParams.get("error");

  const [selectedRole, setSelectedRole] = useState<RoleId>("super_admin");
  const [email, setEmail] = useState(DEMO_USERS.super_admin.email);
  const [password, setPassword] = useState(DEMO_STAFF_PASSWORD);
  const [isLoading, setIsLoading] = useState(false);
  const [activeQuickRole, setActiveQuickRole] = useState<RoleId | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(
    urlError === "unauthorized_staff"
      ? "هذا الحساب غير مصرح له بالدخول إلى لوحة التحكم الداخلية."
      : null
  );
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleQuickAuthLogin = async (roleId: RoleId) => {
    const targetUser = DEMO_USERS[roleId];
    setSelectedRole(roleId);
    setEmail(targetUser.email);
    setPassword(DEMO_STAFF_PASSWORD);
    setErrorMessage(null);
    setSuccessMessage(null);
    setIsLoading(true);
    setActiveQuickRole(roleId);

    const result = await signInAsRole(roleId);
    if (!result.success) {
      setErrorMessage(result.error || "تعذر تسجيل الدخول عبر Supabase Auth.");
      setIsLoading(false);
      setActiveQuickRole(null);
      return;
    }

    setSuccessMessage(
      `تم توثيق الجلسة باسم: ${result.user?.name} (${result.user?.roleTitle})`
    );
    router.push(redirectTo);
    router.refresh();
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);
    setIsLoading(true);

    const result = await signInWithEmailPassword(email, password);
    if (!result.success) {
      setErrorMessage(result.error || "بيانات الدخول غير صحيحة.");
      setIsLoading(false);
      return;
    }

    setSuccessMessage(
      `تم تسجيل الدخول بنجاح: ${result.user?.name} (${result.user?.roleTitle})`
    );
    router.push(redirectTo);
    router.refresh();
  };

  return (
    <div className="w-full max-w-lg space-y-6">
      {/* Main Login Card */}
      <div className="rounded-2xl border border-[#E2ECF5] bg-white p-6 md:p-8">
        <div className="mb-6 flex items-center justify-between border-b border-[#E2ECF5] pb-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#1E293B]">
            <KeyRound className="size-4 text-[#2360A5]" />
            <span>المصادقة المؤسسية المباشرة</span>
          </div>
          <Badge
            variant="secondary"
            className="border border-[#47A3B8]/30 bg-[#47A3B8]/15 px-2.5 py-0.5 text-xs font-medium text-[#163063]"
          >
            <span dir="ltr" className="inline-block whitespace-nowrap font-mono">
              RBAC
            </span>
          </Badge>
        </div>

        {/* Inline Pastel Validation Alerts */}
        {errorMessage && (
          <div
            role="alert"
            className="mb-5 flex items-start gap-2.5 rounded-xl border border-rose-500/20 bg-rose-500/10 p-3.5 text-xs leading-relaxed text-rose-700 sm:text-sm"
          >
            <AlertCircle className="mt-0.5 size-4 shrink-0 text-rose-600" />
            <span className="font-medium">{errorMessage}</span>
          </div>
        )}

        {successMessage && (
          <div
            role="status"
            className="mb-5 flex items-start gap-2.5 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3.5 text-xs leading-relaxed text-emerald-700 sm:text-sm"
          >
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />
            <span className="font-medium">{successMessage}</span>
          </div>
        )}

        <form onSubmit={handleFormSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-sm font-medium text-[#163063]"
            >
              البريد الإلكتروني المهني
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-[#475569]" />
              <input
                id="email"
                type="email"
                dir="ltr"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@rawasialomar.sa"
                className="h-11 w-full rounded-xl border border-[#CBD5E1] bg-white pr-10 pl-3.5 text-right font-mono text-sm text-[#163063] placeholder:text-[#475569]/50 transition-all focus-visible:border-[#2360A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4]/40"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block text-sm font-medium text-[#163063]"
            >
              كلمة المرور
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-[#475569]" />
              <input
                id="password"
                type="password"
                dir="ltr"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-11 w-full rounded-xl border border-[#CBD5E1] bg-white pr-10 pl-3.5 text-right font-mono text-sm text-[#163063] transition-all focus-visible:border-[#2360A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4]/40"
              />
            </div>
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            size="xl"
            className="h-11 w-full bg-[#163063] text-sm font-semibold text-white hover:bg-[#2360A5]"
          >
            {isLoading ? (
              <span>جاري التحقق من الجلسة...</span>
            ) : (
              <>
                <span>تسجيل الدخول إلى المنظومة</span>
                <ArrowLeft className="size-4" />
              </>
            )}
          </Button>
        </form>

        <Separator className="my-6 bg-[#E2ECF5]" />

        {/* Well-Spaced Demo Role Switcher */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#1E293B]">
              الدخول السريع بحسابات الموظفين
            </span>
            <span className="text-xs text-[#475569]">
              كلمة المرور:{" "}
              <span
                dir="ltr"
                className="inline-block whitespace-nowrap rounded bg-[#F2F8FC] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#2360A5]"
              >
                {DEMO_STAFF_PASSWORD}
              </span>
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {QUICK_ROLES.map((role) => {
              const Icon = role.icon;
              const isSelected = selectedRole === role.id;
              const isRoleLoading = activeQuickRole === role.id;
              return (
                <button
                  key={role.id}
                  type="button"
                  disabled={isLoading}
                  onClick={() => handleQuickAuthLogin(role.id)}
                  className={cn(
                    "flex items-start gap-3 rounded-xl border p-3.5 text-right transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4]",
                    isSelected
                      ? "border-[#2360A5] bg-[#F2F8FC]"
                      : "border-[#E2ECF5] bg-white hover:border-[#3488C4] hover:bg-[#F8FAFC]"
                  )}
                >
                  <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border border-[#E2ECF5] bg-white text-[#2360A5]">
                    <Icon className="size-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-semibold text-[#1E293B]">
                        {role.title}
                      </span>
                      <span
                        dir="ltr"
                        className="inline-block whitespace-nowrap font-mono text-[10px] text-[#475569]"
                      >
                        {role.tag}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-[11px] text-[#475569]">
                      {isRoleLoading ? (
                        "جاري التوثيق..."
                      ) : (
                        <span
                          dir="ltr"
                          className="inline-block whitespace-nowrap font-mono"
                        >
                          {role.email}
                        </span>
                      )}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Back to Public Site */}
      <div className="text-center">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475569] transition-colors hover:text-[#163063]"
        >
          <ArrowRight className="size-4" />
          <span>العودة إلى الموقع العام لشركة رواسي العمر</span>
        </Link>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div
      dir="rtl"
      className="flex min-h-screen flex-col items-center justify-center bg-[#F2F8FC] px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="mb-8 text-center">
        <div className="mb-5 flex justify-center">
          <BrandLogo className="h-10 w-auto" />
        </div>
        <Badge
          variant="secondary"
          className="mb-3 gap-1.5 border border-[#3488C4]/20 bg-white px-3 py-1 text-xs font-semibold text-[#2360A5]"
        >
          <ShieldCheck className="size-3.5 text-[#47A3B8]" />
          بوابة المنظومة الإدارية والتنفيذية الداخلية
        </Badge>
        <h1 className="text-2xl font-bold leading-snug text-[#163063] md:text-3xl">
          تسجيل الدخول لمنسوبي رواسي العمر
        </h1>
        <p className="mt-1.5 text-sm text-[#475569]">
          الوصول الموحد المحمي عبر نظام الصلاحيات المؤسسي
        </p>
      </div>

      <Suspense
        fallback={
          <div className="w-full max-w-lg rounded-2xl border border-[#E2ECF5] bg-white p-8 text-center text-sm text-[#475569]">
            جاري تحميل بوابة الدخول...
          </div>
        }
      >
        <LoginFormContent />
      </Suspense>
    </div>
  );
}
