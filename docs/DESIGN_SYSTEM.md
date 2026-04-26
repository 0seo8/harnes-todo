# Design System

## Current State

There is no dedicated design system yet. The app currently uses the default
Next.js starter UI, Tailwind utilities, and a small set of global CSS variables.

## Existing Tokens

Defined in `app/globals.css`:

- `--background`
- `--foreground`
- Tailwind inline theme bindings:
  - `--color-background`
  - `--color-foreground`
  - `--font-sans`
  - `--font-mono`

Fonts are loaded in `app/layout.tsx`:

- `Geist` as `--font-geist-sans`
- `Geist_Mono` as `--font-geist-mono`

## UI Principles

- Keep UI simple until product requirements are known.
- Prefer accessible semantic HTML before custom abstractions.
- Use clear focus states and keyboard-operable controls.
- Avoid adding a component library until repeated patterns justify it.
- Keep colors and spacing consistent with Tailwind utilities unless a documented
  token exists.

## Unknown / Needs verification

- Brand colors, typography scale, spacing scale, component variants, icon set,
  motion rules, and accessibility targets are not yet defined.
