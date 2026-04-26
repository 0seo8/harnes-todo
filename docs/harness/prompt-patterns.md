# Prompt Patterns

Use these prompts to keep agent work concrete and verifiable.

## Repository Recon

```text
Inspect this repository before making changes. Summarize package scripts,
framework version, source structure, config files, CI, and Unknown / Needs
verification items. Do not modify files yet.
```

## Execution Plan

```text
Create an execution plan using
docs/exec-plans/templates/execution-plan-template.md. Base it only on the
current repository. Mark uncertain details as Unknown / Needs verification.
```

## Implementation

```text
Implement the planned change with scoped edits. Follow AGENTS.md, read relevant
Next.js docs from node_modules/next/dist/docs/ before framework-sensitive
changes, and update docs when behavior or commands change.
```

## Verification

```text
Run the verification loop from docs/harness/verification-loop.md. Report each
command, whether it passed, and any residual risk.
```

## Self Review

```text
Review the diff using docs/harness/review-loop.md. Focus on regressions,
server/client boundaries, accessibility, security, stale docs, and missing
verification.
```

## PR Description

```text
Draft a PR description with Summary, Added / Changed Files, Verification
Results, Unknown / Needs Verification, and Recommended Next Steps.
```
