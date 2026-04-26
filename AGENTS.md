<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This repo uses Next.js 16.2.4. APIs, conventions, and file structure may differ
from older Next.js knowledge. Before editing Next.js code, read the relevant
guide in `node_modules/next/dist/docs/` and heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Harness Engineering System v1

## Purpose

- Give Codex a compact map for understanding, planning, implementing, verifying,
  and reviewing changes in this repository.
- Keep this file short. Put durable details in `docs/`.
- Mark uncertain facts as `Unknown / Needs verification`.

## First Steps

- Inspect `package.json`, `app/`, `public/`, root config files, and any new CI
  files before planning.
- Use PowerShell-native commands if `rg` is unavailable or blocked.
- Read the relevant Next.js docs from `node_modules/next/dist/docs/` before
  changing App Router, routing, rendering, CSS, image, or build behavior.
- Check for user changes before editing. This workspace may not expose `.git`.
- Prefer small, scoped edits that match the existing project shape.

## Source of Truth

- Runtime: Next.js `16.2.4`, React `19.2.4`, TypeScript, Tailwind CSS v4.
- Package manager files indicate pnpm usage.
- This workspace may not expose the `.git` directory to Codex.
- App router entry points: `app/layout.tsx`, `app/page.tsx`.
- Global styles: `app/globals.css`.
- Static assets: `public/`.
- Scripts: `package.json`.
- Architecture overview: `ARCHITECTURE.md`.
- Detailed engineering docs: `docs/`.
- Harness workflow docs: `docs/harness/`.

## How to Plan

- Start by writing the goal, non-goals, touched files, risks, and verification
  commands.
- Inspect current files before proposing new abstractions.
- Name the exact commands that will prove the change.
- For multi-step work, use `docs/exec-plans/templates/execution-plan-template.md`.
- Identify whether a change is routing, rendering, styling, data, config, docs,
  or tooling.
- List unknowns instead of inventing missing product, CI, deployment, or testing
  details.
- Keep plans short enough to execute and update as facts change.

## How to Implement

- Follow existing App Router conventions: folders define route segments; `page`
  files expose routes; `layout` files wrap segments.
- Keep root configuration files minimal unless a real requirement appears.
- Prefer colocated code only when it belongs to a route segment.
- Prefer top-level shared folders only after shared code exists.
- Components are Server Components by default. Add `"use client"` only for state,
  event handlers, effects, browser APIs, or client-only hooks.
- Keep global CSS in `app/globals.css`; prefer Tailwind utilities for component
  styling and CSS Modules only when utilities are insufficient.
- Use `next/image` for local and remote images unless there is a concrete reason
  not to.
- Keep secrets on the server. Only `NEXT_PUBLIC_` variables may be exposed to the
  browser.
- Update docs when behavior, architecture, commands, or conventions change.

## How to Verify

- Run the narrowest useful checks first, then broaden before finishing.
- If `pnpm` is unavailable in the shell, try local binaries and record the
  limitation.
- Current baseline commands:
  - `pnpm docs:validate`
  - `pnpm lint`
  - `pnpm build`
- If a command cannot run, record the reason and the residual risk.
- For UI changes, inspect the app in a browser after starting `pnpm dev` when
  feasible.
- See `docs/harness/verification-loop.md` and `docs/TESTING.md`.

## How to Review

- Review diffs before reporting completion.
- Re-read touched docs for stale claims.
- Check that any new script works in this repository, not just in theory.
- Look for behavior regressions, server/client boundary mistakes, accessibility
  issues, missing validation, broken routes, build failures, and stale docs.
- Confirm that changed docs match changed code.
- Use `docs/harness/review-loop.md` for the PR-ready checklist.

## When to Update Docs

- Update `ARCHITECTURE.md` when app structure, runtime boundaries, or data flow
  changes.
- Update `docs/FRONTEND.md` and `docs/DESIGN_SYSTEM.md` when UI patterns or
  tokens change.
- Update `docs/TESTING.md` and `docs/QUALITY.md` when commands, tooling, or
  quality gates change.
- Update `docs/SECURITY.md` when auth, secrets, network calls, storage, or data
  handling changes.
- Update harness docs when agent workflow, verification, review, or prompt
  patterns change.

## Important Links

- `ARCHITECTURE.md`
- `docs/README.md`
- `docs/FRONTEND.md`
- `docs/DESIGN_SYSTEM.md`
- `docs/TESTING.md`
- `docs/QUALITY.md`
- `docs/SECURITY.md`
- `docs/EXECUTION_PLANS.md`
- `docs/harness/agent-workflow.md`
- `docs/harness/verification-loop.md`
- `docs/harness/review-loop.md`
- `docs/harness/prompt-patterns.md`
- `docs/exec-plans/templates/execution-plan-template.md`
