import React from "react";
import Link from "next/link";
import { ArrowLeft, Megaphone } from "lucide-react";
import { AnnouncementTone } from "@/lib/siteAnnouncements";
import { getActiveSiteAnnouncements } from "@/lib/siteAnnouncements.server";
import { cn } from "@/lib/utils";

const TONE_STYLES: Record<
  AnnouncementTone,
  { wrapper: string; badge: string; text: string; cta: string }
> = {
  info: {
    wrapper: "border-b border-[#E2ECF5] bg-[#F2F8FC] text-[#163063]",
    badge: "border border-[#47A3B8]/35 bg-white text-[#163063]",
    text: "text-[#475569]",
    cta: "text-[#2360A5] hover:text-[#163063]",
  },
  highlight: {
    wrapper: "border-b border-[#163063] bg-[#163063] text-white",
    badge: "border border-[#47A3B8]/40 bg-[#47A3B8]/20 text-white",
    text: "text-[#E2ECF5]",
    cta: "text-[#7DD3E8] hover:text-white",
  },
  urgent: {
    wrapper: "border-b border-amber-200 bg-amber-50 text-amber-950",
    badge: "border border-amber-300 bg-white text-amber-800",
    text: "text-amber-900/85",
    cta: "text-amber-900 hover:text-amber-950",
  },
};

export async function AnnouncementBar() {
  const announcements = await getActiveSiteAnnouncements();
  if (announcements.length === 0) return null;

  const active = announcements[0];
  const styles = TONE_STYLES[active.tone];
  const isExternal =
    active.ctaUrl?.startsWith("https://") ||
    active.ctaUrl?.startsWith("http://");

  return (
    <div dir="rtl" className={cn("w-full", styles.wrapper)}>
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1.5 px-4 py-2.5 text-center text-xs sm:px-6 sm:text-[13px] lg:px-8">
        <span
          className={cn(
            "inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
            styles.badge
          )}
        >
          <Megaphone className="size-3 shrink-0" />
          <span>{active.badgeLabel}</span>
        </span>

        <span className="font-semibold">{active.title}</span>

        {active.message && (
          <span className={cn("hidden sm:inline", styles.text)}>
            {active.message}
          </span>
        )}

        {active.ctaUrl && active.ctaLabel && (
          isExternal ? (
            <a
              href={active.ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "inline-flex items-center gap-1 font-semibold underline underline-offset-4 transition-colors",
                styles.cta
              )}
            >
              <span>{active.ctaLabel}</span>
              <ArrowLeft className="size-3" />
            </a>
          ) : (
            <Link
              href={active.ctaUrl}
              className={cn(
                "inline-flex items-center gap-1 font-semibold underline underline-offset-4 transition-colors",
                styles.cta
              )}
            >
              <span>{active.ctaLabel}</span>
              <ArrowLeft className="size-3" />
            </Link>
          )
        )}
      </div>
    </div>
  );
}

export default AnnouncementBar;
