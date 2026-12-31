import { z } from "zod";

export const ANNOUNCEMENT_TONES = ["info", "highlight", "urgent"] as const;
export type AnnouncementTone = (typeof ANNOUNCEMENT_TONES)[number];

export interface SiteAnnouncement {
  id: string;
  title: string;
  message: string;
  badgeLabel: string;
  ctaLabel: string | null;
  ctaUrl: string | null;
  tone: AnnouncementTone;
  isActive: boolean;
  displayOrder: number;
  createdAt: string;
  updatedAt: string;
}

export const ANNOUNCEMENT_TONE_META: Record<
  AnnouncementTone,
  { label: string; badgeClass: string }
> = {
  info: {
    label: "هادئ (معلوماتي)",
    badgeClass: "border-[#47A3B8]/30 bg-[#F2F8FC] text-[#163063]",
  },
  highlight: {
    label: "بارز (كحلي رئيسي)",
    badgeClass: "border-[#163063] bg-[#163063] text-white",
  },
  urgent: {
    label: "مهم (تنبيه)",
    badgeClass: "border-amber-500/30 bg-amber-50 text-amber-800",
  },
};

const safeCtaUrlSchema = z
  .union([
    z
      .string()
      .trim()
      .max(500)
      .refine(
        (v) =>
          v.startsWith("/") ||
          v.startsWith("https://") ||
          v.startsWith("http://"),
        "الرابط يجب أن يبدأ بـ / أو https://"
      ),
    z.literal(""),
    z.null(),
  ])
  .optional()
  .transform((v) => (v && v.trim().length > 0 ? v.trim() : null));

export const CreateAnnouncementSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "عنوان الإعلان يجب أن لا يقل عن 3 أحرف")
    .max(140, "الحد الأقصى للعنوان 140 حرفاً"),
  message: z
    .string()
    .trim()
    .max(320, "الحد الأقصى لنص الإعلان 320 حرفاً")
    .optional()
    .default(""),
  badgeLabel: z
    .string()
    .trim()
    .max(24, "الحد الأقصى للشارة 24 حرفاً")
    .optional()
    .default("إعلان"),
  ctaLabel: z
    .union([z.string().trim().max(40), z.literal(""), z.null()])
    .optional()
    .transform((v) => (v && v.trim().length > 0 ? v.trim() : null)),
  ctaUrl: safeCtaUrlSchema,
  tone: z.enum(ANNOUNCEMENT_TONES).optional().default("info"),
  isActive: z.boolean().optional().default(true),
  displayOrder: z.number().int().min(0).max(999).optional().default(0),
});

export const UpdateAnnouncementSchema = z.object({
  id: z.string().uuid("معرف الإعلان غير صالح"),
  title: z.string().trim().min(3).max(140).optional(),
  message: z.string().trim().max(320).optional(),
  badgeLabel: z.string().trim().max(24).optional(),
  ctaLabel: z
    .union([z.string().trim().max(40), z.literal(""), z.null()])
    .optional()
    .transform((v) =>
      v === undefined ? undefined : v && v.trim().length > 0 ? v.trim() : null
    ),
  ctaUrl: safeCtaUrlSchema,
  tone: z.enum(ANNOUNCEMENT_TONES).optional(),
  isActive: z.boolean().optional(),
  displayOrder: z.number().int().min(0).max(999).optional(),
});

export function mapAnnouncementRow(
  row: Record<string, unknown>
): SiteAnnouncement {
  const rawTone = String(row.tone || "info") as AnnouncementTone;
  const tone: AnnouncementTone = ANNOUNCEMENT_TONES.includes(rawTone)
    ? rawTone
    : "info";

  return {
    id: String(row.id),
    title: String(row.title || "").trim(),
    message: String(row.message || "").trim(),
    badgeLabel: String(row.badge_label || "إعلان").trim(),
    ctaLabel: row.cta_label ? String(row.cta_label).trim() : null,
    ctaUrl: row.cta_url ? String(row.cta_url).trim() : null,
    tone,
    isActive: Boolean(row.is_active),
    displayOrder: Number(row.display_order || 0),
    createdAt: String(row.created_at || ""),
    updatedAt: String(row.updated_at || ""),
  };
}
