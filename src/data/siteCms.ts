import { z } from "zod";

export const SITE_SECTION_IDS = [
  "hero",
  "metrics",
  "partnership",
  "sectors",
  "portfolio",
  "tracks",
  "methodology",
  "cta",
] as const;

export type SiteSectionId = (typeof SITE_SECTION_IDS)[number];

export const SiteSectionSchema = z.object({
  id: z.enum(SITE_SECTION_IDS),
  title: z.string().trim().min(2).max(60),
  description: z.string().trim().min(2).max(160),
  visible: z.boolean(),
});

export const HeroCmsSchema = z.object({
  badgeText: z.string().trim().min(2, "الشارة مطلوبة").max(50, "الحد الأقصى 50 حرفاً"),
  titleLine1: z.string().trim().min(2, "السطر الأول مطلوب").max(40, "الحد الأقصى 40 حرفاً"),
  titleLine2Prefix: z.string().trim().min(1, "مقدمة السطر الثاني مطلوبة").max(24, "الحد الأقصى 24 حرفاً"),
  highlightWord: z.string().trim().min(2, "الكلمة المميزة مطلوبة").max(30, "الحد الأقصى 30 حرفاً"),
  subtitle: z.string().trim().min(10, "الوصف قصير جداً").max(220, "الحد الأقصى 220 حرفاً"),
  primaryCtaLabel: z.string().trim().min(2).max(30),
  secondaryCtaLabel: z.string().trim().min(2).max(30),
  imageUrl: z.string().trim().min(1, "مسار الصورة مطلوب"),
  captionLabel: z.string().trim().min(2).max(50),
  captionTitle: z.string().trim().min(2).max(80),
});

export const PortfolioSectionCmsSchema = z.object({
  badgeText: z.string().trim().min(2).max(50),
  title: z.string().trim().min(2).max(60),
  subtitle: z.string().trim().min(5).max(200),
  maxItems: z.number().int().min(1).max(12),
});

export const NavFooterCmsSchema = z.object({
  navCtaLabel: z.string().trim().min(2).max(30),
  footerTagline: z.string().trim().min(5).max(180),
});

export const SiteCmsConfigSchema = z.object({
  sections: z.array(SiteSectionSchema).min(1),
  hero: HeroCmsSchema,
  portfolioSection: PortfolioSectionCmsSchema,
  navFooter: NavFooterCmsSchema,
  updatedAt: z.string().optional(),
});

export type SiteSectionConfig = z.infer<typeof SiteSectionSchema>;
export type HeroCmsConfig = z.infer<typeof HeroCmsSchema>;
export type PortfolioSectionCmsConfig = z.infer<typeof PortfolioSectionCmsSchema>;
export type NavFooterCmsConfig = z.infer<typeof NavFooterCmsSchema>;
export type SiteCmsConfig = z.infer<typeof SiteCmsConfigSchema>;

export const DEFAULT_SITE_CMS_CONFIG: SiteCmsConfig = {
  sections: [
    {
      id: "hero",
      title: "الهيرو الرئيسي",
      description: "العنوان الافتتاحي، الوصف التعريفي، أزرار الإجراء، والصورة المعمارية الرئيسية.",
      visible: true,
    },
    {
      id: "metrics",
      title: "مؤشرات الأثر والإنجاز",
      description: "شريط الأرقام والإحصائيات المعتمدة لرواسي العمر.",
      visible: true,
    },
    {
      id: "partnership",
      title: "شريط الشراكة الاستراتيجية",
      description: "رسالة الشراكة التكاملية للجهات والجمعيات.",
      visible: true,
    },
    {
      id: "sectors",
      title: "خدماتنا",
      description: "بطاقات الحلول والخدمات الاستشارية والتنفيذية المتكاملة.",
      visible: true,
    },
    {
      id: "portfolio",
      title: "معرض أعمالنا بالصور",
      description: "عرض المشاريع المنفذة مع صور قبل وبعد التنفيذ وتفاصيل الجهة والمدينة.",
      visible: true,
    },
    {
      id: "tracks",
      title: "مسارات التنفيذ",
      description: "توضيح المسارات التخصصية للقطاع غير الربحي والأعمال.",
      visible: true,
    },
    {
      id: "methodology",
      title: "منهجية العمل",
      description: "خطوات التنفيذ والحوكمة من التصميم إلى الإغلاق.",
      visible: true,
    },
    {
      id: "cta",
      title: "دعوة بدء المشروع",
      description: "القسم الختامي لتوجيه الزائر إلى نموذج طلب المشروع.",
      visible: true,
    },
  ],
  hero: {
    badgeText: "الشريك الاستراتيجي والتنفيذي والتقني",
    titleLine1: "نحوّل المشاريع...",
    titleLine2Prefix: "إلى",
    highlightWord: "أثر مستدام.",
    subtitle:
      "نقود تنفيذ الحلول التقنية ودعم وتنفيذ المشاريع والمبادرات وبناء المعززات المستقبلية والتمكين التقني والتشغيلي للجمعيات بالتكامل مع حاضنة الجمعيات.",
    primaryCtaLabel: "حدثنا عن مشروعك",
    secondaryCtaLabel: "استكشف ركائز التنفيذ",
    imageUrl: "/images/hero-architecture.jpg",
    captionLabel: "التكامل الاستراتيجي والتنفيذي والتقني",
    captionTitle: "جهة واحدة، مسار واضح نحو أثر مستدام",
  },
  portfolioSection: {
    badgeText: "المشاريع والممكنات",
    title: "نماذج التنفيذ والمعززات الرقمية",
    subtitle:
      "مشاريع وممكنات تنفيذية وتقنية منشورة من رواسي العمر تعكس مسارات التحول الرقمي، تنفيذ المشاريع، بناء المعززات المستقبلية، وتمكين الجمعيات.",
    maxItems: 6,
  },
  navFooter: {
    navCtaLabel: "تواصل معنا",
    footerTagline:
      "الشريك الاستراتيجي والتنفيذي والتقني بالتكامل مع حاضنة الجمعيات — نحوّل المشاريع إلى أثر مستدام.",
  },
};
