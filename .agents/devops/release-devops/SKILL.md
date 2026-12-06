---
name: release-devops
description: >-
  Use when building, verifying, committing, or deploying Rawasi Al-Omar to GitHub
  (origin + upstream) and Vercel, or managing the local Next.js preview server.
---

# Release & DevOps Runbook (Rawasi Al-Omar)

## Environment Notes (Windows PowerShell 5.1)
- Never use `&&` in PowerShell 5.1; chain commands with `; if ($LASTEXITCODE -eq 0) { ... }`.
- Stop any active `next start` background daemon before running `pnpm build` to avoid `.next` file locks on Windows.

## Pre-Release Gate
1. Run ESLint on changed files: `pnpm exec eslint <files>`.
2. Run production build: `pnpm build` (must exit `0` across all routes).
3. Inspect `git status -s` to ensure no secrets (`.env*`), temp files, or unintended diffs are staged.

## Dual-Remote Git & Vercel Push Protocol
- **`origin`**: `alghzwanyk6-tech/rawasi-alaomer.git`
- **`upstream`**: `alghzwanik9/rawasi-alaomer.git` (**powers live Vercel `rawasialomar.sa` & `rawasi-alaomer.vercel.app`**)
- Always push releases to **both** remotes when the user requests deployment:
  ```powershell
  git push origin main ; if ($LASTEXITCODE -eq 0) { git push upstream main }
  ```
- Restart local preview server as daemon if needed: `pnpm exec next start -p 3030`.
