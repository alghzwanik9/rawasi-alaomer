# Rawasi Al-Omar (رواسي العمر) — Semantic Design System (DESIGN.md)

> **Single Source of Truth for Design Architecture & UI Engineering**
> Generated in compliance with `taste-design`, `tailwind-patterns`, and `tailwind-design-system`.

---

## 1. Visual Theme & Atmosphere
- **Architectural Spirit:** Crisp, bright, airy light-mode architectural aesthetic with generous whitespace and high-trust clarity.
- **Surface Balance:** 80% pure crisp white (`#FFFFFF`) alternating gently with very pale ice blue tint (`#F2F8FC`), framed by cool architectural borders (`#E2ECF5`).
- **Lighting & Depth:** Soft ambient depth without dirty dropshadows. High-contrast typography and subtle 1px structural borders communicate elevation and tactile hierarchy.
- **Direction:** RTL primary (`dir="rtl"`) with natural Arabic spatial rhythms, paired with full LTR code/metric support.

---

## 2. 4-Color Calibrated Brand Palette

| Role | Color Name | Hex Code | Purpose & Function |
|------|------------|----------|-------------------|
| **Primary Brand** | Deep Royal Navy | `#163063` | Headings (`h1`, `h2`), authoritative branding, primary buttons, executive sidebar fill |
| **Secondary Brand** | Classic Corporate Blue | `#2360A5` | Interactive links, secondary CTAs, focus outlines, step badges, icons |
| **Accent Sky** | Bright Sky Cerulean | `#3488C4` | Metrics highlights, progress indicators, active card hover borders, secondary accents |
| **Accent Teal** | Soft Turquoise Teal | `#47A3B8` | Partnership badges, verification indicators, active pulses, SROI & non-profit trust elements |
| **Base Surface** | Pure White | `#FFFFFF` | Primary canvas (80%), cards fill, inputs background, navbar background |
| **Surface Tint** | Pale Ice Blue | `#F2F8FC` | Alternating section backgrounds, table headers, icon containers, badge pills |
| **Border Accent** | Cool Architectural Border | `#E2ECF5` | 1px clean separation borders, table grid lines, card perimeters |
| **Body Neutral** | Muted Steel Body | `#526071` | Primary explanatory text, metadata, field descriptions, subtitles |
| **Dark Ink** | Deep Charcoal Ink | `#0E1D2B` | High-contrast data values, numbers, table text, input text |

---

## 3. Typographic Architecture

### 3.1 Font Families
- **Primary Unified Arabic Font:** `IBM Plex Sans Arabic` (`weights: 400, 500, 600, 700`)
- **Latin & Technical Fallback:** `IBM Plex Sans` (`weights: 400, 500, 600, 700`)
- **Strict Inheritance:** All headings, paragraphs, cards, form inputs, buttons, tables, badges, and modals strictly inherit `IBM Plex Sans Arabic`.

### 3.2 Crisp Visual Hierarchy
| Element | Scale & Classes | Weight | Color | Line Height |
|---------|-----------------|--------|-------|-------------|
| **Page Title (`h1`)** | `text-3xl md:text-5xl` | `font-bold` (700) | `#163063` | `leading-tight` (1.2) |
| **Section Heading (`h2`)** | `text-2xl md:text-3xl` | `font-bold` (700) | `#163063` | `leading-snug` (1.3) |
| **Card Heading (`h3`)** | `text-lg md:text-xl` | `font-semibold` (600) | `#1E293B` / `#163063` | `leading-normal` (1.35) |
| **Subheading / Meta (`h4`)** | `text-sm md:text-base` | `font-semibold` (600) | `#2360A5` | `leading-normal` (1.4) |
| **Body Text (`p`)** | `text-base` | `font-normal` (400) | `#526071` | `leading-relaxed` (1.625) |
| **Secondary / Footnote** | `text-xs sm:text-sm` | `font-medium` (500) | `#526071` | `leading-normal` (1.5) |
| **Numbers & Reference IDs** | `font-bold tracking-tight` | `700` | `#163063` | `font-arabic` |

---

## 4. Component Standards

### 4.1 Cards & Containers
- **Class Pattern:** `rounded-2xl border border-[#E2ECF5] bg-white p-6 md:p-8 hover:border-[#3488C4]/50 transition-all`
- **Hover Effects:** Micro-elevation via crisp border transition (`border-[#3488C4]/50`) and subtle shadow lift (`shadow-sm hover:shadow-md`).
- **Top Accent Stripe:** Optional 1.5px top bar using one of the 4 brand colors to anchor domain category.

### 4.2 Buttons & Interactive Elements
- **Primary CTA:** `bg-[#163063] hover:bg-[#2360A5] text-white text-sm md:text-base font-bold py-3.5 px-7 rounded-xl shadow-sm transition-all duration-200 active:scale-[0.99]`
- **Secondary CTA:** `bg-white hover:bg-[#F2F8FC] text-[#2360A5] border border-[#E2ECF5] hover:border-[#2360A5] text-sm md:text-base font-bold py-3.5 px-6 rounded-xl transition-all`
- **Ghost Action:** `text-[#2360A5] hover:text-[#163063] hover:bg-[#F2F8FC] py-2 px-3 rounded-lg text-xs md:text-sm font-semibold transition-colors`

### 4.3 Form Inputs & Selects
- **Inputs:** `w-full px-4 py-3 bg-white rounded-xl border border-[#E2ECF5] text-sm text-[#0E1D2B] placeholder:text-[#526071]/60 focus:border-[#2360A5] focus:ring-2 focus:ring-[#2360A5]/15 outline-none transition-all`
- **Labels:** `text-xs md:text-sm font-bold text-[#163063] mb-1.5 block`
- **Helper/Validation:** `text-xs text-[#526071] mt-1` (or `text-red-600` for errors)

---

## 5. The 6 Core Official Brochure Services
1. **إعداد وتصميم المشاريع (Project Preparation & Design)** — `slug: project-design`
   - صياغة المبادرات والمشاريع التنموية والمؤسسية وبناء وثائق المشاريع وفق معايير الجهات المانحة والمشرفة.
2. **إعداد الدراسات والميزانيات (Studies & Budgets Preparation)** — `slug: studies-budgets`
   - إعداد دراسات الاحتياج، دراسات الجدوى الاقتصادية والاجتماعية، وبناء الميزانيات التقديرية والتشغيلية بدقة.
3. **إدارة فرص التوثيق (Documentation Opportunities Management)** — `slug: documentation-opportunities`
   - تنظيم وحوكمة توثيق المخرجات والشواهد والفرص التنموية لضمان حفظ الحقوق والأثر.
4. **المتابعة والتقييم (Monitoring & Evaluation - M&E)** — `slug: monitoring-evaluation`
   - متابعة تنفيذ المشاريع ميدانياً ومؤسسياً، وقياس مؤشرات الأداء والأثر المتحقق (KPIs & SROI) لضمان الجودة.
5. **إغلاق المشاريع والتوثيق (Project Closure & Final Documentation)** — `slug: project-closure`
   - إعداد التقارير الختامية، تسوية المخرجات، وإغلاق ملفات المشاريع بصيغة احترافية معتمدة لدى المانحين والجهات الإشرافية.
6. **خدمات متخصصة للجمعيات (Specialized Services for Associations)** — `slug: association-services`
   - حلول التأسيس، الحوكمة، الاستدامة المالية، وبناء القدرات المؤسسية للمنظمات غير الربحية.

---

## 6. Official Strategic Partnership Badge
> **«بالشراكة مع: حاضنة الجمعيات لتنمية المنظمات غير الربحية — دعم \| تنمية \| تمكين»**
- Prominently placed on Homepage, `/non-profit`, and `/about`.
- Directs non-profit clients to specialized advisory and project qualification flows.

---

## 7. Official Contact Channels
- **Phone / WhatsApp:** `+966 53 888 1885` (`966538881885`)
- **Official Email:** `info@rawasialomar.sa`
- **Project Reference ID Schema:** `RAO-2026-XXX`
