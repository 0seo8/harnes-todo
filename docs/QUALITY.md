# Quality

## Baseline

- TypeScript strict mode is enabled.
- ESLint uses Next.js core web vitals and TypeScript presets.
- Docs validation is available through `pnpm docs:validate`.
- Build verification is available through `pnpm build`.

## Coding Standards

- Match the existing project structure before adding new folders.
- Keep components small and purpose-driven.
- Prefer Server Components unless interactivity requires a Client Component.
- Keep side effects and browser APIs out of server-rendered code.
- Prefer explicit data shapes over `any`.
- Keep docs and scripts in sync with actual behavior.

## Review Focus

- Broken routes or incorrect App Router file conventions.
- Over-broad `"use client"` boundaries.
- Secrets or server-only logic exposed to the client.
- Missing loading, error, empty, or disabled states for new interactive flows.
- Unverified commands or stale documentation.

## Unknown / Needs verification

- Formatter command is not defined.
- CI quality gates are not configured.
- Code ownership and review policy are not defined.
