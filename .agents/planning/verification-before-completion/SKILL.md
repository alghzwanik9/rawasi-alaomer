---
name: verification-before-completion
description: >-
  Use before claiming any implementation, fix, or refactor is complete. Enforces
  evidence-based verification via lint, TypeScript, and Next.js build checks.
---

# Verification Before Completion

## Mandatory Checks (Evidence Before Assertions)
1. **ESLint:** Run `pnpm exec eslint <modified-files>` and confirm **0 errors** (watch React 19 `react-hooks/set-state-in-effect`).
2. **Production Build:** On Windows, stop any running `next start` task holding `.next` before running `pnpm build`, and verify exit code `0` with all routes compiled cleanly.
3. **Contract Safety:** Confirm RBAC, Supabase auth flows, and API response shapes remain intact.
4. **Honest Reporting:** Report exact command results and never claim a check passed without running it in the current state.
