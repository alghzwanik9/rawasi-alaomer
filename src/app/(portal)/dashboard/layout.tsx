"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BrandLogo } from "@/components/BrandLogo";
import {
  LayoutDashboard,
  Inbox,
  BookOpenCheck,
  Users2,
  ExternalLink,
  LogOut,
  Menu,
  X,
  ChevronDown,
  CheckCircle2,
  Clock,
  Briefcase,
  Target,
  ShieldCheck,
  LayoutTemplate,
  CalendarClock,
} from "lucide-react";
import {
  DEMO_USERS,
  RoleId,
  UserProfile,
  getCurrentUser,
  signInAsRole,
  signOutCurrentUser,
  syncSessionUser,
} from "@/data/portalAuth";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  {
    label: "نظرة عامة",
    href: "/dashboard",
    icon: LayoutDashboard,
    exact: true,
  },
  {
    label: "طلبات المشاريع (CRM)",
    href: "/dashboard/leads",
    icon: Inbox,
  },
  {
    label: "الموارد البشرية والدوام",
    href: "/dashboard/hr",
    icon: Clock,
  },
  {
    label: "المشاريع والمهام",
    href: "/dashboard/projects",
    icon: Briefcase,
  },
  {
    label: "الاجتماعات والقرارات",
    href: "/dashboard/meetings",
    icon: CalendarClock,
  },
  {
    label: "المبادرات والأثر",
    href: "/dashboard/initiatives",
    icon: Target,
  },
  {
    label: "إدارة مرجع الجمعيات (CMS)",
    href: "/dashboard/marjea-cms",
    icon: BookOpenCheck,
  },
  {
    label: "تزيين وإدارة الواجهة",
    href: "/dashboard/site-cms",
    icon: LayoutTemplate,
  },
  {
    label: "الحوكمة والرقابة",
    href: "/dashboard/governance",
    icon: ShieldCheck,
  },
  {
    label: "فريق العمل والصلاحيات",
    href: "/dashboard/team",
    icon: Users2,
  },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<UserProfile>(
    DEMO_USERS.super_admin
  );
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
  const [isSwitchingRole, setIsSwitchingRole] = useState(false);

  useEffect(() => {
    const syncInitial = () => setCurrentUser(getCurrentUser());
    syncInitial();
    syncSessionUser().then((synced) => {
      if (synced) {
        setCurrentUser(synced);
      }
    });
    const onRoleChange = () => setCurrentUser(getCurrentUser());
    window.addEventListener("rao-role-changed", onRoleChange);
    return () => window.removeEventListener("rao-role-changed", onRoleChange);
  }, []);

  const handleRoleSwitch = async (roleId: RoleId) => {
    setIsSwitchingRole(true);
    setRoleMenuOpen(false);
    const result = await signInAsRole(roleId);
    if (result.success && result.user) {
      setCurrentUser(result.user);
      router.refresh();
    }
    setIsSwitchingRole(false);
  };

  const handleLogout = async () => {
    await signOutCurrentUser();
    router.push("/login?switch=1");
    router.refresh();
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#F8FAFC] text-[#0E1D2B]">
      {/* FIXED RIGHT SIDEBAR (w-64 = 256px) */}
      <aside
        aria-label="القائمة الجانبية للوحة التحكم"
        className={cn(
          "fixed inset-y-0 right-0 z-40 flex w-64 flex-col justify-between border-l border-white/10 bg-[#163063] p-5 text-white transition-transform duration-200",
          sidebarOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"
        )}
      >
        <div className="flex flex-col overflow-y-auto">
          {/* Brand Header */}
          <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-5">
            <BrandLogo inverted href="/dashboard" className="h-8 w-auto" />
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label="إغلاق القائمة"
              className="rounded-lg p-1.5 text-white/70 hover:bg-white/10 hover:text-white lg:hidden"
            >
              <X className="size-5" />
            </button>
          </div>

          {/* Active User Summary */}
          <div className="mb-6 rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="flex items-center gap-3">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#2360A5] text-xs font-bold text-white">
                {currentUser.avatarInitials}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold text-white">
                  {currentUser.name}
                </p>
                <p className="mt-0.5 truncate text-[11px] text-[#A5C8FF]">
                  {currentUser.roleTitle}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Links (medium weight text-sm, clean bg-white/10 active state) */}
          <nav className="space-y-1" aria-label="أقسام لوحة التحكم">
            {NAV_LINKS.map((item) => {
              const Icon = item.icon;
              const isActive = item.exact
                ? pathname === item.href
                : pathname?.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-white/10 text-white"
                      : "text-white/75 hover:bg-white/5 hover:text-white"
                  )}
                >
                  <Icon className="size-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Public Links */}
        <div className="space-y-1.5 border-t border-white/10 pt-4">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between rounded-xl px-3.5 py-2 text-xs font-medium text-white/75 transition-colors hover:bg-white/5 hover:text-white"
          >
            <span>معاينة الموقع العام</span>
            <ExternalLink className="size-3.5" />
          </Link>
          <Link
            href="/marjea"
            target="_blank"
            className="flex items-center justify-between rounded-xl px-3.5 py-2 text-xs font-medium text-[#7DD3E8] transition-colors hover:bg-white/5 hover:text-white"
          >
            <span>فتح مرجع الجمعيات</span>
            <ExternalLink className="size-3.5" />
          </Link>
        </div>
      </aside>

      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-[#0E1D2B]/40 backdrop-blur-[1px] lg:hidden"
        />
      )}

      {/* MAIN WORKSPACE OFFSET BY RIGHT FIXED SIDEBAR (lg:pr-64) */}
      <div className="flex min-h-screen flex-col lg:pr-64">
        {/* Sticky Top Header */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-[#E2ECF5] bg-white/95 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => setSidebarOpen(true)}
              aria-label="فتح القائمة الجانبية"
              className="border-[#E2ECF5] text-[#163063] lg:hidden"
            >
              <Menu className="size-5" />
            </Button>

            <div className="flex items-center gap-2">
              <span className="hidden size-2 rounded-full bg-[#47A3B8] sm:inline-block" />
              <span className="text-sm font-semibold text-[#163063]">
                لوحة التحكم الإدارية والتنفيذية
              </span>
              <span className="hidden text-xs text-[#475569] md:inline">
                — منظومة رواسي العمر
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Role Switcher Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setRoleMenuOpen(!roleMenuOpen)}
                className="inline-flex h-9 items-center gap-2 rounded-xl border border-[#E2ECF5] bg-[#F2F8FC] px-3 text-xs font-medium text-[#163063] transition-colors hover:border-[#3488C4]"
              >
                <span className="hidden text-[#475569] sm:inline">الدور:</span>
                <span className="font-semibold text-[#2360A5]">
                  {isSwitchingRole
                    ? "جاري تبديل الجلسة..."
                    : `${currentUser.name.split(" ")[0]} (${currentUser.roleTitle})`}
                </span>
                <ChevronDown className="size-3.5 text-[#475569]" />
              </button>

              {roleMenuOpen && (
                <div className="absolute left-0 mt-2 w-72 rounded-2xl border border-[#E2ECF5] bg-white p-2 shadow-lg">
                  <div className="mb-1 border-b border-[#E2ECF5] px-3 py-2">
                    <p className="text-xs font-semibold text-[#475569]">
                      تبديل دور الموظف للاختبار
                    </p>
                  </div>
                  {(Object.keys(DEMO_USERS) as RoleId[]).map((rId) => {
                    const u = DEMO_USERS[rId];
                    const isCurrent = currentUser.role === rId;
                    return (
                      <button
                        type="button"
                        key={rId}
                        onClick={() => handleRoleSwitch(rId)}
                        className={cn(
                          "flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-right text-xs transition-colors",
                          isCurrent
                            ? "bg-[#2360A5]/10 font-semibold text-[#2360A5]"
                            : "text-[#1E293B] hover:bg-[#F8FAFC]"
                        )}
                      >
                        <div>
                          <p className="font-semibold">{u.name}</p>
                          <p className="text-[11px] text-[#475569]">
                            {u.roleTitle}
                          </p>
                        </div>
                        {isCurrent && (
                          <CheckCircle2 className="size-4 text-[#2360A5]" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={handleLogout}
              title="تسجيل الخروج"
              aria-label="تسجيل الخروج"
              className="text-[#475569] hover:bg-[#F2F8FC] hover:text-[#163063]"
            >
              <LogOut className="size-4" />
            </Button>
          </div>
        </header>

        {/* Centered Inner Workspace Canvas (max-w-7xl mx-auto p-6 md:p-8) */}
        <main className="w-full flex-1">
          <div className="mx-auto w-full max-w-7xl p-6 md:p-8">{children}</div>
        </main>
      </div>
    </div>
  );
}
