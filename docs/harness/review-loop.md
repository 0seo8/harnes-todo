# Review Loop

Use this before calling work complete or drafting a PR.

## Self Review Checklist

- The change solves the stated goal.
- The scope matches the plan.
- No unrelated user changes were reverted.
- App Router conventions are valid for the installed Next.js version.
- Server and Client Component boundaries are intentional.
- New UI has accessible labels, keyboard behavior, and stable layout.
- New code avoids exposing secrets to the client.
- Docs changed when commands, architecture, security, testing, or workflow
  changed.
- `pnpm docs:validate` passes after doc edits.
- `pnpm lint` and `pnpm build` pass, or failures are documented.

## Diff Review Prompts

- What behavior changed?
- What could break for the user?
- What assumptions did the implementation make?
- Which files are most likely to hide regressions?
- Is the verification strong enough for the risk?

## PR Readiness

A PR is ready when:

- Summary is concise and file-specific.
- Verification commands and results are listed.
- Unknowns are explicit.
- Follow-up work is separated from this change.
