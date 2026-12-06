---
name: anti-ui-slop
description: >-
  Use when designing, refining, or reviewing any UI page or component to prevent
  generic AI-looking layouts, visual clutter, RTL glitches, or incomplete states.
---

# Anti-UI-Slop Checklist (Rawasi Al-Omar)

## Visual Discipline
- Maintain calm, bright, airy light-mode architecture (`#FFFFFF` surfaces, `1px solid #E2ECF5` borders, `rounded-2xl`, subtle `hover:border-[#3488C4]`).
- No generic gradients, heavy drop shadows, neon glows, glassmorphism clutter, or Lorem Ipsum text.
- Preserve visual symmetry on paired cards (equal visual weight, aligned footers, consistent padding).

## RTL & States Verification
- Verify every page covers loading, empty, error, hover, active, and `focus-visible` states.
- Confirm floating widgets (`AIAssistantWidget`) never overlap footer links or wizard CTAs (`pb-20` on mobile forms).
- Confirm zero horizontal overflow on mobile (`375px`), tablet (`768px`), and desktop (`1280px+`).
- Confirm all numeric/Latin tokens render LTR without flipping or awkward line breaks.
