# Codex Agent Workflow

## Standard Flow

1. Read `AGENTS.md`.
2. Inspect `package.json`, source directories, config files, and relevant docs.
3. Read relevant Next.js docs from `node_modules/next/dist/docs/` before editing
   framework-sensitive code.
4. Summarize known facts and unknowns.
5. Plan the smallest safe change.
6. Implement in scoped edits.
7. Run the verification loop.
8. Run the review loop.
9. Report changes, verification, unknowns, and next steps.

## Repository Discovery Checklist

- `package.json` scripts and dependencies.
- App routes under `app/`.
- Static assets under `public/`.
- Root configs: `next.config.ts`, `eslint.config.mjs`, `tsconfig.json`,
  `postcss.config.mjs`, `pnpm-workspace.yaml`.
- CI files if added later.
- Existing docs under `docs/`.

## Planning Rules

- Use an execution plan for multi-step or risky work.
- Do not invent missing architecture, CI, or product details.
- Prefer `Unknown / Needs verification` over confident guesses.
- Keep the plan tied to files and commands.

## Implementation Rules

- Preserve the App Router conventions documented for this installed Next.js
  version.
- Keep Server Components as the default.
- Add Client Component boundaries narrowly.
- Update docs in the same change when conventions or commands change.
