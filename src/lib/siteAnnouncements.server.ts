import { cacheLife, cacheTag } from "next/cache";
import { getSupabaseAdminClient } from "@/lib/supabase/server";
import {
  SiteAnnouncement,
  mapAnnouncementRow,
} from "@/lib/siteAnnouncements";

export async function getActiveSiteAnnouncements(): Promise<
  SiteAnnouncement[]
> {
  "use cache";
  cacheLife("minutes");
  cacheTag("site-announcements");

  const supabase = getSupabaseAdminClient();
  if (!supabase) return [];

  try {
    const { data, error } = await supabase
      .from("site_announcements")
      .select("*")
      .eq("is_active", true)
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: false })
      .limit(3);

    if (error || !Array.isArray(data)) return [];
    return data.map((r) => mapAnnouncementRow(r as Record<string, unknown>));
  } catch {
    return [];
  }
}
