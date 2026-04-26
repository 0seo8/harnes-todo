# Execution Plan: Add Korean test naming guide

Last verified: 2026-04-26

## Status

- State: Completed
- Owner: Codex
- Created: 2026-04-26
- Last updated: 2026-04-26
- Related issue / PR:

## Goal

테스트 코드 작성 가이드에 한글 테스트명 규칙을 추가하고, 기존 칸반 CRUD 테스트명을 그 규칙에 맞게 개선한다.

## Non-goals

- 테스트 대상 동작을 새로 확장하지 않는다.
- 테스트 러너나 assertion 라이브러리를 교체하지 않는다.

## Context

- 사용자는 테스트 명칭을 한글로 작성하고, 테스트 이름에 작업할 것과 기대 결과를 포함하길 요청했다.
- 현재 테스트 도구 문서는 `docs/TESTING.md`이다.
- 칸반 CRUD 테스트는 `tests/unit/kanban-board.test.tsx`에 있다.

## Files Expected to Change

- `docs/TESTING.md`
- `tests/unit/kanban-board.test.tsx`
- `docs/exec-plans/active/2026-04-26-add-korean-test-naming-guide.md`

## Step-by-step Plan

1. 현재 테스트 문서와 칸반 테스트명을 확인한다.
2. `docs/TESTING.md`에 테스트 명명 규칙을 추가한다.
3. 칸반 CRUD 테스트의 `describe`/`it` 이름을 한글로 바꾸고 작업과 기대 결과를 포함한다.
4. 테스트와 문서 검증을 실행한다.
5. EXEC_PLAN에 검증 결과를 기록한다.

## Verification Plan

- `pnpm agent:test`
- `pnpm agent:docs`
- 필요 시 `pnpm agent:check`

## Rollback Plan

문제가 생기면 `docs/TESTING.md`와 `tests/unit/kanban-board.test.tsx` 변경만 되돌린다.

## Progress Log

- 2026-04-26: EXEC_PLAN 생성 및 테스트 문서/칸반 테스트 조사 시작.
- 2026-04-26: `docs/TESTING.md`에 한글 테스트 명명 규칙을 추가함.
- 2026-04-26: 칸반 CRUD 테스트명을 작업과 기대 결과를 포함한 한글 이름으로 변경함.

## Verification Results

- `node_modules\.bin\vitest.CMD run --passWithNoTests`: passed, 5 tests.
- `node scripts\generate-docs.mjs`: passed.
- `node scripts\validate-docs.mjs`: passed with 9 existing documentation warnings.
- `node_modules\.bin\tsc.CMD --noEmit`: passed.
- `node_modules\.bin\eslint.CMD`: passed.

## Open Questions

- 없음.

## Completion Criteria

- 테스트 명명 규칙이 문서화된다.
- 칸반 CRUD 테스트명이 한글이며 작업과 기대 결과를 포함한다.
- 테스트와 문서 검증이 통과한다.
