# Execution Plans

Use an execution plan when a change has multiple steps, unclear risk, or touches
architecture, routing, data flow, security, or user-visible behavior.

## When to Create One

- New feature work.
- Refactors crossing multiple files.
- Changes to framework configuration.
- Testing, CI, or release process changes.
- Security-sensitive changes.

## How to Use

1. Copy `docs/exec-plans/templates/execution-plan-template.md`.
2. Fill in facts from the repository.
3. Mark unknowns as `Unknown / Needs verification`.
4. Update the progress log as work proceeds.
5. Keep the verification plan current when implementation changes.

## Plan Quality Bar

- The goal is concrete.
- Non-goals prevent scope drift.
- Expected file changes are named.
- Verification commands are runnable or explicitly blocked.
- Risks and rollback are clear enough for another agent to continue.
