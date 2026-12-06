---
name: writing-plans
description: >-
  Use before implementing multi-file features, architectural refactors, or complex
  changes to produce a concise, verifiable step-by-step execution plan.
---

# Writing Plans

## When to Use
- Multi-file features, schema/auth changes, or cross-route UI refactors.
- Skip for trivial 1–2 file edits; execute those directly.

## Plan Format
1. **Goal & Constraints:** 2 lines stating scope, non-goals, and preserved contracts (RBAC, Supabase, APIs, RTL brand rules).
2. **Affected Files:** Exact workspace file paths.
3. **Ordered Steps (3–7 max):** Atomic, independently verifiable steps aligned with `PROJECT_PLAN.md`.
4. **Verification Gate:** Exact commands (`eslint`, `pnpm build`, route/browser check) required before marking done.
