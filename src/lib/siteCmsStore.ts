import fs from "fs";
import path from "path";
import {
  DEFAULT_SITE_CMS_CONFIG,
  SiteCmsConfig,
  SiteCmsConfigSchema,
} from "@/data/siteCms";
import {
  PortfolioProject,
  SEEDED_PORTFOLIO_PROJECTS,
} from "@/data/portalEnterpriseSeed";
import { getSupabaseAdminClient } from "@/lib/supabase/server";

const SITE_CMS_FILE_PATH = path.join(
  process.cwd(),
  "src",
  "data",
  "siteCmsStore.json"
);

let memorySiteCms: SiteCmsConfig = structuredClone(DEFAULT_SITE_CMS_CONFIG);
let memoryPortfolioProjects: PortfolioProject[] = [...SEEDED_PORTFOLIO_PROJECTS];

export function getMemoryPortfolioProjects(): PortfolioProject[] {
  return memoryPortfolioProjects;
}

export function setMemoryPortfolioProjects(projects: PortfolioProject[]) {
  memoryPortfolioProjects = projects;
}

export function readSiteCmsConfig(): SiteCmsConfig {
  try {
    if (fs.existsSync(SITE_CMS_FILE_PATH)) {
      const raw = fs.readFileSync(SITE_CMS_FILE_PATH, "utf-8");
      const parsed = JSON.parse(raw);
      const validated = SiteCmsConfigSchema.safeParse(parsed);
      if (validated.success) {
        memorySiteCms = validated.data;
        return validated.data;
      }
    }
  } catch (error) {
    console.error("Failed to read site CMS store:", error);
  }
  return memorySiteCms;
}

export function writeSiteCmsConfig(config: SiteCmsConfig): SiteCmsConfig {
  const nextConfig: SiteCmsConfig = {
    ...config,
    updatedAt: new Date().toISOString(),
  };
  memorySiteCms = nextConfig;
  try {
    fs.writeFileSync(
      SITE_CMS_FILE_PATH,
      JSON.stringify(nextConfig, null, 2),
      "utf-8"
    );
  } catch (error) {
    // Read-only filesystem in serverless runtime; memory cache still updated
    console.warn("Could not persist siteCmsStore.json to disk:", error);
  }
  return nextConfig;
}

export function resetSiteCmsConfig(): SiteCmsConfig {
  return writeSiteCmsConfig(structuredClone(DEFAULT_SITE_CMS_CONFIG));
}

export async function getPublishedPortfolioProjects(
  limit = 6
): Promise<PortfolioProject[]> {
  const supabase = getSupabaseAdminClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("portfolio_projects")
        .select("*")
        .eq("is_published", true)
        .order("completion_date", { ascending: false })
        .limit(limit);

      if (!error && Array.isArray(data) && data.length > 0) {
        return data.map((row: Record<string, unknown>) => ({
          id: String(row.id ?? ""),
          title: String(row.title ?? ""),
          sectorSlug: (row.sector_slug as PortfolioProject["sectorSlug"]) || "tech",
          sectorName: String(row.sector_name ?? "تنفيذ الحلول التقنية والتحول الرقمي"),
          clientName: String(row.client_name ?? ""),
          city: String(row.city ?? "الرياض"),
          budgetRange: String(row.budget_range ?? ""),
          summary: String(row.summary ?? ""),
          scope: Array.isArray(row.scope) ? (row.scope as string[]) : [],
          beforeImage: String(
            row.before_image_url ??
              row.beforeImage ??
              "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80"
          ),
          afterImage: String(
            row.after_image_url ??
              row.afterImage ??
              "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80"
          ),
          status: (row.status as PortfolioProject["status"]) || "completed",
          isPublished: Boolean(row.is_published ?? true),
          completionDate: String(row.completion_date ?? ""),
        }));
      }
    } catch {
      // Fallback to seeded projects
    }
  }

  return memoryPortfolioProjects.filter((p) => p.isPublished).slice(0, limit);
}
