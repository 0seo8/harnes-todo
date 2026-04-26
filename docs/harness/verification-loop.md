# Verification Loop

## Baseline Commands

Run these before reporting completion when relevant:

```bash
pnpm docs:validate
pnpm lint
pnpm build
```

## Loop

1. Run the narrowest command that checks the change.
2. Fix failures that are caused by the current change.
3. Re-run the failed command.
4. Run the broader baseline commands before finishing.
5. Record commands that could not be run and why.

## UI Verification

For user-visible UI work:

- Start `pnpm dev` when feasible.
- Inspect the affected route in a browser.
- Check responsive layout, keyboard access, focus states, and text overflow.
- Confirm images and fonts render as expected.

## Documentation Verification

- Run `pnpm docs:validate`.
- Confirm required docs are not empty.
- Confirm docs describe the current repository, not desired future state.

## Known Gaps

Unknown / Needs verification:

- There is no unit, component, browser, or accessibility test runner yet.
- There is no CI workflow yet.
