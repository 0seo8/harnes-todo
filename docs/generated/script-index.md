# 스크립트 색인

Last verified: 2026-04-26

`pnpm docs:generate`로 생성한 문서입니다.

| 스크립트 | 명령 |
|---|---|
| `agent:build` | `pnpm build` |
| `agent:check` | `pnpm lint && pnpm typecheck && pnpm docs:validate && pnpm architecture:validate` |
| `agent:docs` | `pnpm docs:generate && pnpm docs:validate` |
| `agent:fix` | `pnpm lint:fix` |
| `agent:test` | `pnpm test` |
| `architecture:validate` | `node scripts/validate-architecture.mjs` |
| `build` | `next build` |
| `dev` | `next dev` |
| `docs:generate` | `node scripts/generate-docs.mjs` |
| `docs:validate` | `node scripts/validate-docs.mjs` |
| `exec-plan:complete` | `node scripts/complete-exec-plan.mjs` |
| `exec-plan:create` | `node scripts/create-exec-plan.mjs` |
| `exec-plan:post-commit` | `node scripts/post-commit-exec-plan.mjs` |
| `exec-plan:verify` | `node scripts/verify-exec-plan.mjs` |
| `lint` | `eslint` |
| `prepare` | `husky` |
| `start` | `next start` |
| `test` | `vitest run --passWithNoTests` |
| `test:e2e` | `playwright test` |
| `test:watch` | `vitest` |
| `typecheck` | `tsc --noEmit` |
