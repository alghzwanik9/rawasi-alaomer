import type { Metadata } from "next";
import {
  IBM_Plex_Sans_Arabic,
  IBM_Plex_Sans,
  JetBrains_Mono,
} from "next/font/google";
import { DirectionProvider } from "@/components/ui/direction";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";
import "./globals.css";

const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-arabic",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-sans",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "رواسي العمر | الشريك الاستراتيجي والتنفيذي والتقني",
  description:
    "الشريك الاستراتيجي والتنفيذي والتقني لتنفيذ الحلول التقنية، ودعم وتنفيذ المشاريع والمبادرات، وبناء المعززات المستقبلية، والتمكين التقني والتشغيلي للجمعيات بالتكامل مع حاضنة الجمعيات.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={cn(
        "scroll-smooth",
        ibmPlexSansArabic.variable,
        ibmPlexSans.variable,
        jetBrainsMono.variable
      )}
    >
      <body className="flex min-h-screen flex-col bg-background font-sans text-foreground antialiased">
        <DirectionProvider dir="rtl">
          <TooltipProvider delayDuration={200}>
            {children}
            <Toaster position="top-center" richColors />
          </TooltipProvider>
        </DirectionProvider>
      </body>
    </html>
  );
}
