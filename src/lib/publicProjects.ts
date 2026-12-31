import { cacheLife, cacheTag } from "next/cache";
import { PillarSlug } from "@/data/siteContent";
import { getSupabaseAdminClient } from "@/lib/supabase/server";

export type ShowcaseProjectStatus =
  | "planning"
  | "active"
  | "review"
  | "completed"
  | "archived";

export interface PublicShowcaseProject {
  id: string;
  title: string;
  pillarSlug: PillarSlug;
  status: ShowcaseProjectStatus;
  summary: string;
  outcomesMetrics: Record<string, string | number>;
  coverImageUrl?: string;
  startDate?: string;
  targetEndDate?: string;
}

const VALID_PILLARS: readonly PillarSlug[] = [
  "tech-solutions",
  "project-execution",
  "future-enablers",
  "technical-enablement",
];

const VALID_STATUSES: readonly ShowcaseProjectStatus[] = [
  "planning",
  "active",
  "review",
  "completed",
  "archived",
];

function sanitizeOutcomes(raw: unknown): Record<string, string | number> {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return {};
  }
  const clean: Record<string, string | number> = {};
  for (const [key, value] of Object.entries(raw as Record<string, unknown>)) {
    if (
      (typeof value === "string" || typeof value === "number") &&
      key.trim().length > 0
    ) {
      clean[key.trim()] = value;
    }
  }
  return clean;
}

function mapShowcaseRow(
  row: Record<string, unknown>
): PublicShowcaseProject | null {
  const id = String(row.id || "").trim();
  const title = String(row.title || "").trim();
  if (!id || !title) return null;

  const rawPillar = String(row.pillar_slug || "project-execution") as PillarSlug;
  const pillarSlug: PillarSlug = VALID_PILLARS.includes(rawPillar)
    ? rawPillar
    : "project-execution";

  const rawStatus = String(row.status || "active") as ShowcaseProjectStatus;
  const status: ShowcaseProjectStatus = VALID_STATUSES.includes(rawStatus)
    ? rawStatus
    : "active";

  const rawCover = String(row.cover_image_url || "").trim();
  const coverImageUrl =
    rawCover.startsWith("https://") || rawCover.startsWith("http://")
      ? rawCover
      : undefined;

  return {
    id,
    title,
    pillarSlug,
    status,
    summary: String(row.summary || "").trim(),
    outcomesMetrics: sanitizeOutcomes(row.outcomes_metrics),
    coverImageUrl,
    startDate: row.start_date ? String(row.start_date) : undefined,
    targetEndDate: row.target_end_date
      ? String(row.target_end_date)
      : undefined,
  };
}

/**
 * Fetches public project/enabler showcase records from the RLS-safe
 * `public.public_projects_showcase` view (no internal inquiry/org/owner IDs).
 * Returns [] cleanly when Supabase is unconfigured or the Phase 2 migration
 * has not yet been applied, allowing the UI to render turnkey blueprints.
 */
export async function getPublicShowcaseProjects(
  limit = 6
): Promise<PublicShowcaseProject[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("public-showcase");

  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return [];
  }

  try {
    const { data, error } = await supabase
      .from("public_projects_showcase")
      .select(
        "id, title, pillar_slug, status, summary, outcomes_metrics, cover_image_url, start_date, target_end_date"
      )
      .in("status", ["planning", "active", "review", "completed"])
      .order("created_at", { ascending: false })
      .limit(limit);

    if (error || !Array.isArray(data)) {
      return [];
    }

    return data
      .map((row) => mapShowcaseRow(row as Record<string, unknown>))
      .filter((item): item is PublicShowcaseProject => item !== null);
  } catch {
    return [];
  }
}
