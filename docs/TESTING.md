# Testing

## Current Commands

```bash
pnpm docs:validate
pnpm lint
pnpm build
```

## Current Coverage

- ESLint is configured with Next.js core web vitals and TypeScript rules.
- `next build` provides production build and type integration checks.
- `scripts/validate-docs.mjs` verifies required documentation files exist and
  are not empty.

## Missing Test Layers

Unknown / Needs verification:

- Unit test runner.
- Component test runner.
- End-to-end/browser test runner.
- Accessibility automation.
- CI execution environment.

## Suggested Future Additions

- Add unit tests when reusable logic appears.
- Add component or browser tests when UI behavior becomes interactive.
- Add CI that runs `pnpm docs:validate`, `pnpm lint`, and `pnpm build`.
- Add a smoke test for `/` once the starter page becomes product UI.
