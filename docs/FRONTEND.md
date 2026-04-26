# Frontend Guide

## Framework

- This app uses Next.js `16.2.4` with the App Router.
- Read relevant files in `node_modules/next/dist/docs/` before changing routing,
  layouts, pages, rendering boundaries, CSS, images, or build behavior.
- `app/layout.tsx` is the root layout and must keep `html` and `body` tags.
- `app/page.tsx` is the root route at `/`.

## Server and Client Components

- Components are Server Components by default.
- Add `"use client"` only when using state, event handlers, effects, browser
  APIs, custom client hooks, or client-only third-party widgets.
- Keep server-only logic out of Client Components.
- Props passed from Server Components to Client Components must be serializable.

## Routing

- Folders inside `app/` define URL segments.
- A route becomes public only when a segment has `page.tsx` or `route.ts`.
- Use nested `layout.tsx` files for shared UI across route segments.
- Use route groups only when organization should not affect the URL path.

## Styling

- Tailwind CSS v4 is available through `app/globals.css` and
  `postcss.config.mjs`.
- Keep global CSS limited to tokens, resets, and truly global rules.
- Prefer Tailwind utilities for component styles.
- Use CSS Modules only when utilities are not expressive enough or when scoped
  custom CSS is clearer.

## Images and Assets

- Use `next/image` for images when possible.
- Put static assets in `public/`.
- Give all meaningful images descriptive `alt` text.

## Unknown / Needs verification

- No component library, design token package, state library, form library, or
  data-fetching convention exists yet.
