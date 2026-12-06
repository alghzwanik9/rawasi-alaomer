"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ArrowLeft, User } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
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
}

const navItems: NavItem[] = [
  { label: "الرئيسية", href: "/" },
  { label: "من نحن", href: "/about" },
  { label: "خدماتنا", href: "/sectors" },
  { label: "القطاع غير الربحي", href: "/non-profit" },
  { label: "مرجع الجمعيات", href: "/marjea" },
  { label: "الأثر", href: "/impact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      dir="rtl"
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-[#E2ECF5] bg-white/95 backdrop-blur-sm transition-shadow duration-200",
        isScrolled && "shadow-[0_2px_12px_rgba(22,48,99,0.04)]"
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <BrandLogo className="h-9 w-auto" />

        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="القائمة الرئيسية"
        >
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-lg px-3.5 py-2 text-sm transition-colors",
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

        <div className="flex items-center gap-2">
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="hidden text-[#475569] hover:bg-[#F2F8FC] hover:text-[#163063] sm:inline-flex"
          >
            <Link href="/login">
              <User className="size-4 text-[#2360A5]" />
              <span>بوابة الموظفين</span>
            </Link>
          </Button>

          <Button
            asChild
            size="default"
            className="rounded-lg bg-[#163063] px-4 font-semibold text-white hover:bg-[#2360A5]"
          >
            <Link href="/start-project">
              <span>ابدأ مشروعك</span>
              <ArrowLeft className="size-4" />
            </Link>
          </Button>

          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="border-[#E2ECF5] text-[#163063] lg:hidden"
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
                  <BrandLogo className="h-8 w-auto" />
                </SheetTitle>
              </SheetHeader>

              <nav
                className="flex flex-col gap-1 px-4 py-4"
                aria-label="قائمة الجوال"
              >
                {navItems.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname?.startsWith(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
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

              <Separator />

              <div className="flex flex-col gap-2.5 p-4">
                <Button
                  asChild
                  size="lg"
                  className="w-full justify-between bg-[#163063] text-white hover:bg-[#2360A5]"
                >
                  <Link
                    href="/start-project"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span>ابدأ مشروعك</span>
                    <ArrowLeft className="size-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="w-full justify-between border-[#CBD5E1] bg-white text-[#163063] hover:bg-[#F2F8FC]"
                >
                  <Link
                    href="/login"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span className="flex items-center gap-2">
                      <User className="size-4 text-[#2360A5]" />
                      بوابة الموظفين
                    </span>
                    <ArrowLeft className="size-4" />
                  </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
