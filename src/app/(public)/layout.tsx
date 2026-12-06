import React from "react";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { AIAssistantWidget } from "@/components/public/AIAssistantWidget";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <div className="flex-1 pt-[72px]">{children}</div>
      <AIAssistantWidget />
      <Footer />
    </div>
  );
}
