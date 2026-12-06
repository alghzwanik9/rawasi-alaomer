import React from "react";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";

export default function MarjeaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div dir="rtl" className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <div className="flex-1 pt-[72px]">{children}</div>
      <Footer />
    </div>
  );
}
