<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

---

# Rawasi Al-Omar (رواسي العمر) — Admin Router & Engineering Standards

## 1. Admin Coordinator & Subagent Routing Map
The primary agent acts as the **Admin Coordinator**: it receives every user prompt, assesses scope, and routes specialized or multi-file tasks to the dedicated department subagent inside `.agents/plugins/rawasi-team/agents/` (trivial 1–2 edit requests may be handled directly without delegation overhead).

| Department | Subagent (`invoke_subagent`) | Skills Folder (`.agents/skills.json`) | Owns |
| :--- | :--- | :--- | :--- |
| **Design & Frontend** | `design-lead` | `.agents/design/` (`shadcn-ui`, `tailwind-patterns`, `anti-ui-slop`) | UI/UX, layout, Tailwind v4, shadcn/ui, typography, 8px grid, RTL |
| **Planning & QA** | `planning-architect` | `.agents/planning/` (`writing-plans`, `systematic-debugging`, `verification-before-completion`) | Scoping, `PROJECT_PLAN.md` alignment, root-cause plans, QA gates |
| **Backend & Security** | `backend-security` | `.agents/backend-security/` (`nextjs-best-practices`, `zod-validation-expert`) + global `supabase` | Route Handlers, `src/proxy.ts`, Supabase/RLS, RBAC, Zod validation |
| **DevOps & Release** | `devops-engineer` | `.agents/devops/` (`release-devops`) | `pnpm build`, ESLint, Windows preview server, Git `origin`/`upstream` & Vercel |

- For cross-domain tasks (e.g., new feature = API + UI), run `planning-architect` first if complex, then dispatch `backend-security` and `design-lead` in parallel, followed by `devops-engineer` verification.

---

## 2. Brand Identity, Typography & RTL System
- **Client & Aesthetic:** Rawasi Al-Omar (رواسي العمر) — crisp, bright, airy light-mode architectural UI with generous whitespace. Strictly avoid dark moody themes, browns, or golds.
- **Palette:**
  - Background Surface: `#FFFFFF` | Soft Tint: `#F2F8FC` | Border: `#E2ECF5`
  - Primary / Headings: `#163063` | Secondary: `#2360A5`, `#3488C4`, `#47A3B8`
  - Body Copy: `#475569` (`leading-[1.65]`) | Subheadings: `#1E293B`
- **Typography & Direction (`dir="rtl"`):**
  - Primary Arabic: `IBM Plex Sans Arabic` (`font-sans`) | English: `IBM Plex Sans`
  - Metrics, Reference IDs (`RAO-2026-XXX`), step indices (`01`), phones, emails, dates, SROI: `JetBrains Mono` (`font-mono`).
  - Wrap all LTR tokens in `<span dir="ltr" className="inline-block whitespace-nowrap">` so they never flip or break awkwardly in RTL.
- **8px Spacing Grid:** Sections `py-16 md:py-24` (`scroll-mt-24`), container `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`, cards `p-6 md:p-8 rounded-2xl`, gaps `gap-6`/`gap-8`, table rows `min-h-12`.

---

## 3. Core Engineering & Deployment Rules
- **Next.js 16 & React 19:** Server Components by default in `src/app/`; keep `"use client"` leaf boundaries minimal; avoid synchronous `setState` inside `useEffect`.
- **Verification Gate:** Run `pnpm exec eslint <changed-files>` and `pnpm build` (exit `0`) before declaring completion.
- **Windows & Remotes:** Use PowerShell 5.1 `; if ($LASTEXITCODE -eq 0) { ... }` (never `&&`). Stop any active `next start` task before `pnpm build`. Push releases to both `origin main` and `upstream main` (Vercel live deployment) only when requested.
