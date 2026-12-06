---
name: nextjs-best-practices
description: >-
  Use when authoring or refactoring Next.js 16 App Router pages, layouts, Route
  Handlers, Server/Client Components, or React 19 hooks in Rawasi Al-Omar.
---

# Next.js 16 & React 19 Best Practices

## Core Rules
- **Check Local Docs First:** Next.js 16 has breaking changes (e.g., `src/proxy.ts` middleware, async `params`/`searchParams`, Cache Components). Verify APIs in `node_modules/next/dist/docs/` when unsure.
- **Server Components by Default:** Keep `src/app/` routes as Server Components; isolate `"use client"` to the smallest interactive leaf components.
- **React 19 Effect Purity:** Never call synchronous `setState` directly inside `useEffect` (`react-hooks/set-state-in-effect`). Use async IIFEs with an `active` cleanup flag, event subscriptions, or `queueMicrotask` where appropriate.
- **Security:** Always enforce server-side session & role checks in API routes and `src/proxy.ts`; sanitize `redirectTo` params to relative internal paths only.
