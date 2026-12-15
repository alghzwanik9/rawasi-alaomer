import React from "react";
import { PublicHeader } from "@/components/public/PublicHeader";
import { Footer } from "@/components/public/Footer";
import { AIAssistantWidget } from "@/components/public/AIAssistantWidget";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PublicHeader />
      <div className="flex-1">{children}</div>
      <AIAssistantWidget />
      <Footer />
    </div>
  );
}
