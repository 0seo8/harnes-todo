# Security

## Current State

No auth, API routes, persistence, external network calls, or secret-handling code
was found in the current repository tree.

## Baseline Rules

- Never expose secrets to Client Components.
- Only variables prefixed with `NEXT_PUBLIC_` may be intentionally visible in the
  browser.
- Keep server-only code in server files and consider `server-only` when shared
  modules are introduced.
- Validate and sanitize all untrusted input before use.
- Avoid `dangerouslySetInnerHTML`; if required, document the source and
  sanitization strategy.
- Use `rel="noopener noreferrer"` on external links opened with `target="_blank"`.

## Dependency Hygiene

- Prefer well-maintained packages with clear need.
- Run lint and build after dependency changes.
- Review transitive risk before adding auth, storage, parsing, or crypto
  dependencies.

## Unknown / Needs verification

- Threat model, data classification, auth provider, CSP, deployment platform,
  logging policy, and secret management are not yet defined.
