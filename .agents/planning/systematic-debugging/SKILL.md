---
name: systematic-debugging
description: >-
  Use when diagnosing any bug, build error, runtime failure, auth/Supabase issue,
  or unexpected UI behavior before proposing or applying a fix.
---

# Systematic Debugging

## Protocol
1. **Reproduce & Read Evidence:** Capture the exact error message, HTTP status, stack trace, or failing command output. Never guess.
2. **Isolate Root Cause:** Trace the data flow end-to-end (UI -> API route -> `proxy.ts` / `portalAuth.ts` -> Supabase / RLS -> Env vars).
3. **Fix at the Source:** Apply the smallest clean fix at the root cause; avoid symptom-patching or disabling checks (`eslint-disable` unless strictly justified).
4. **Verify & Guard:** Re-run the exact failing check (`eslint`, `pnpm build`, or live check) and confirm zero regressions.
