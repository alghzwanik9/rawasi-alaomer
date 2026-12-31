"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  href: string;
  homeHref?: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "الرئيسية", href: "/" },
  { label: "من نحن", href: "/about" },
  { label: "ركائز التنفيذ", href: "/sectors", homeHref: "#sectors" },
  { label: "مشاريعنا", href: "/projects", homeHref: "#showcase" },
  { label: "القطاع غير الربحي", href: "/non-profit", homeHref: "#non-profit" },
];

export function PublicHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHome = pathname === "/";

  return (
    <header
      dir="rtl"
      className={cn(
        "sticky top-0 z-50 border-b border-[#E2ECF5] bg-white/95 backdrop-blur-sm transition-shadow duration-200",
        isScrolled && "shadow-[0_2px_12px_rgba(22,48,99,0.04)]"
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <BrandLogo className="h-9 w-auto" showSubtitle={false} />

        <nav
          className="hidden items-center gap-7 md:flex"
          aria-label="القائمة الرئيسية"
        >
          {NAV_ITEMS.map((item) => {
            const targetHref = isHome && item.homeHref ? item.homeHref : item.href;
            const isActive =
              item.href === "/"
                ? isHome
                : pathname?.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={targetHref}
                className={cn(
                  "text-sm transition-colors",
                  isActive
                    ? "font-semibold text-[#163063]"
                    : "font-medium text-[#475569] hover:text-[#163063]"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/start-project"
            className="rounded-xl bg-[#163063] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#2360A5]"
          >
            تواصل معنا
          </Link>

          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="border-[#E2ECF5] text-[#163063] hover:bg-[#F2F8FC] md:hidden"
                aria-label="فتح القائمة"
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              dir="rtl"
              className="w-[300px] sm:w-[340px]"
            >
              <SheetHeader className="border-b border-[#E2ECF5] pb-4 text-right">
                <SheetTitle className="flex items-center">
                  <BrandLogo className="h-8 w-auto" showSubtitle={false} />
                </SheetTitle>
              </SheetHeader>

              <nav
                className="flex flex-col gap-1 px-4 py-4"
                aria-label="قائمة الجوال"
              >
                {NAV_ITEMS.map((item) => {
                  const targetHref =
                    isHome && item.homeHref ? item.homeHref : item.href;
                  const isActive =
                    item.href === "/"
                      ? isHome
                      : pathname?.startsWith(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={targetHref}
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        "rounded-lg px-3 py-2.5 text-sm transition-colors",
                        isActive
                          ? "bg-[#F2F8FC] font-semibold text-[#163063]"
                          : "font-medium text-[#475569] hover:bg-[#F2F8FC] hover:text-[#163063]"
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

export default PublicHeader;
