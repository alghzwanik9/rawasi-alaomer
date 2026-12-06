---
name: shadcn-ui
description: >-
  Use when building, customizing, or composing UI primitives in src/components/ui/
  and feature components for Rawasi Al-Omar using shadcn/ui (Radix + RTL).
---

# shadcn/ui (Rawasi Al-Omar)

## Rules
- Reuse existing primitives in `src/components/ui/` before creating custom controls.
- Keep `dir="rtl"` native via Radix `DirectionProvider` (already mounted in `src/app/layout.tsx`); use logical properties (`ps-`, `pe-`, `ms-`, `me-`, `start-`, `end-`, `text-start`).
- Never hardcode dark-mode themes, browns, or golds. Follow `AGENTS.md` tokens (`#FFFFFF`, `#F2F8FC`, `#E2ECF5`, `#163063`, `#2360A5`, `#3488C4`, `#47A3B8`).
- Enforce minimum `48px` (`min-h-12`) interactive row/touch height on tables and mobile controls, and `focus-visible:ring-2 focus-visible:ring-[#3488C4]` on all interactive elements.
- Install new primitives cleanly with `pnpm dlx shadcn@latest add <component>` only when genuinely needed.
