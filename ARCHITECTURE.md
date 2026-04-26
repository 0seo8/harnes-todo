# Architecture

## Snapshot

This repository is a small Next.js App Router application created from the
default app template.

- Framework: Next.js `16.2.4`
- UI runtime: React `19.2.4`, React DOM `19.2.4`
- Language: TypeScript with `strict: true`
- Styling: Tailwind CSS v4 through `@tailwindcss/postcss`
- Package manager: pnpm, with `pnpm-lock.yaml` and `pnpm-workspace.yaml`
- CI: Unknown / Needs verification. No CI config was found in the current tree.

## Directory Map

```text
app/
  favicon.ico
  globals.css
  layout.tsx
  page.tsx
public/
  file.svg
  globe.svg
  next.svg
  vercel.svg
  window.svg
docs/
  Harness and project engineering documentation.
scripts/
  Local repository automation.
```

## Runtime Model

- `app/layout.tsx` is the root layout and imports `app/globals.css`.
- `app/page.tsx` serves `/`.
- Pages and layouts are Server Components by default in this Next.js version.
- Use Client Components only when the component needs React state, event
  handlers, effects, browser APIs, or client-only hooks.

## Styling Model

- Tailwind is imported once in `app/globals.css` with `@import "tailwindcss";`.
- Global CSS variables define `--background` and `--foreground`.
- Fonts are configured in `app/layout.tsx` with `next/font/google`.

## Configuration

- `next.config.ts` currently contains no custom options.
- `eslint.config.mjs` uses `eslint-config-next/core-web-vitals` and
  `eslint-config-next/typescript`.
- `tsconfig.json` enables strict TypeScript, `moduleResolution: "bundler"`,
  and the `@/*` path alias.

## Unknown / Needs verification

- Product requirements and domain model are not yet defined.
- Persistence, APIs, auth, deployment target, and CI provider are not yet
  defined.
- Automated test framework is not yet installed.
