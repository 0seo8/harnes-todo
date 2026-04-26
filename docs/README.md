# Engineering Docs

These docs are the source of truth for future Codex work in this repository.
Keep entries short, factual, and tied to the current codebase.

## Read Order

1. `AGENTS.md` for the quick operating map.
2. `ARCHITECTURE.md` for repository structure and runtime boundaries.
3. `docs/harness/agent-workflow.md` before starting implementation.
4. `docs/harness/verification-loop.md` before finishing.
5. `docs/harness/review-loop.md` before opening or summarizing a PR.

## Project Facts

- Next.js App Router lives under `app/`.
- The only current route is `/`, implemented by `app/page.tsx`.
- Global styles live in `app/globals.css`.
- Static assets live in `public/`.
- Existing scripts: `dev`, `build`, `start`, `lint`, plus harness docs scripts.

## Maintenance Rules

- Update docs in the same change that alters architecture, commands, testing,
  security, or UI conventions.
- Use `Unknown / Needs verification` for missing or unconfirmed information.
- Run `pnpm docs:validate` after changing required docs.
