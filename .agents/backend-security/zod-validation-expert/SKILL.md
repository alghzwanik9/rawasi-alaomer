---
name: zod-validation-expert
description: >-
  Use when defining or updating API request/response schemas, form validation,
  or TypeScript runtime parsing with Zod in Rawasi Al-Omar.
---

# Zod Validation Standards

## Rules
- Validate all untrusted inputs (API Route Handlers `POST`/`PATCH`, wizard forms, login payloads) with strict Zod schemas before touching Supabase or state.
- Return clear, localized Arabic validation messages for user-facing fields while keeping structured machine-readable error keys.
- Derive TypeScript types via `z.infer<typeof Schema>` instead of duplicating interfaces manually.
- Use `.safeParse()` on API boundaries and return HTTP `400` with clean field error maps on failure.
- Sanitize strings (`.trim()`, max lengths) and validate Saudi phone formats, emails, and allowed enum values explicitly.
