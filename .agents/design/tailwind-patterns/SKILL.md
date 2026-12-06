---
name: tailwind-patterns
description: >-
  Use when styling layouts, responsive grids, spacing, and design tokens with
  Tailwind CSS v4 in Rawasi Al-Omar.
---

# Tailwind CSS v4 Patterns (Rawasi Al-Omar)

## Rules
- Use CSS-first Tailwind v4 tokens defined in `src/app/globals.css` (`@theme inline`); avoid `!important` overrides.
- Follow a strict **8px grid**: sections `py-16 md:py-24`, container `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`, cards `p-6 md:p-8`, grid gaps `gap-6` or `gap-8`.
- Sticky header safety: apply `scroll-mt-24` to section anchor targets so headings never clip under `Navbar`.
- Typography: `IBM Plex Sans Arabic` (`font-sans`) for Arabic UI and `JetBrains Mono` (`font-mono`) for metrics, step numbers (`01`), IDs (`RAO-2026-XXX`), phones, emails, and dates.
- Wrap all LTR tokens (phones, emails, Reference IDs, percentages, SROI, shortcuts like `Ctrl + K`) in `<span dir="ltr" className="inline-block whitespace-nowrap">`.
- Use soft translucent status pills (`bg-[#2360A5]/10 text-[#2360A5]`, `bg-[#47A3B8]/15 text-[#163063]`) instead of harsh solid blocks.
