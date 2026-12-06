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
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200",
        isScrolled
          ? "border-border bg-background/95 backdrop-blur-md"
          : "border-border/60 bg-background/85 backdrop-blur-sm"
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
                    ? "bg-secondary font-semibold text-primary"
                    : "font-medium text-muted-foreground hover:bg-secondary/60 hover:text-primary"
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
            className="hidden text-muted-foreground hover:text-primary sm:inline-flex"
          >
            <Link href="/login">
              <User className="size-4 text-brand-blue" />
              <span>بوابة الموظفين</span>
            </Link>
          </Button>

          <Button asChild size="default" className="rounded-lg font-semibold">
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
                className="lg:hidden"
                aria-label="فتح القائمة"
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[340px]">
              <SheetHeader className="border-b pb-4 text-right">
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
                          ? "bg-secondary font-semibold text-primary"
                          : "font-medium text-muted-foreground hover:bg-secondary/60 hover:text-primary"
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>

              <Separator />

              <div className="flex flex-col gap-2.5 p-4">
                <Button asChild className="w-full justify-between" size="lg">
                  <Link
                    href="/start-project"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span>ابدأ مشروعك الآن</span>
                    <ArrowLeft className="size-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="w-full justify-between"
                  size="lg"
                >
                  <Link
                    href="/login"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span className="flex items-center gap-2">
                      <User className="size-4 text-brand-blue" />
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
