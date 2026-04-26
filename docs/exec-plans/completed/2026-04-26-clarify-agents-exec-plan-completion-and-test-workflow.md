# Execution Plan: Clarify AGENTS exec plan completion and test workflow

Last verified: 2026-04-26

## Status

- State: Completed
- Owner:
- Created: 2026-04-26
- Last updated: 2026-04-26
- Related issue / PR:

## Goal

AGENTS.md의 EXEC_PLAN 완료 규칙과 검증 규칙을 더 명확하게 만든다.

## Non-goals

- husky 스크립트 구현은 변경하지 않는다.
- EXEC_PLAN 템플릿이나 기존 계획 파일은 변경하지 않는다.

## Context

- 사용자는 completed 폴더 위치가 완료 상태의 근거가 되도록 AGENTS.md를 수정하길 요청했다.
- 사용자는 테스트 작성 판단과 실행 규칙이 Workflow 3. 검증에 포함되길 요청했다.

## Files Expected to Change

- `AGENTS.md`
- `docs/exec-plans/active/2026-04-26-clarify-agents-exec-plan-completion-and-test-workflow.md`

## Step-by-step Plan

1. 현재 AGENTS.md의 EXEC_PLAN 생성, 검증, 완료, automation 규칙을 확인한다.
2. EXEC_PLAN에서 State를 요구하지 않도록 작성 규칙을 수정한다.
3. 완료 판정은 completed 폴더 위치로 하며, push 시 husky가 이동한다는 규칙을 명시한다.
4. 검증 단계에 테스트 작성 판단 기준과 테스트 실행/미작성 사유 기록 규칙을 추가한다.
5. 문서 검증을 실행하고 결과를 기록한다.

## Verification Plan

- `pnpm agent:docs`
- 필요 시 `pnpm agent:check`

## Rollback Plan

문제가 생기면 이번 AGENTS.md 변경만 되돌린다.

## Progress Log

- 2026-04-26: EXEC_PLAN 생성 및 AGENTS.md 조사 시작.
- 2026-04-26: AGENTS.md에서 State 기반 완료 규칙을 제거하고 테스트 작성 기준을 추가함.
- 2026-04-26: 문서 생성과 문서 검증을 실행함.

## Verification Results

- `node scripts\generate-docs.mjs`: passed.
- `node scripts\validate-docs.mjs`: passed with 9 existing documentation warnings.
- 테스트 코드: 문서 규칙 변경만 포함하므로 새 테스트를 작성하지 않음.

## Open Questions

- 없음.

## Completion Criteria

- AGENTS.md가 State 기반 완료 규칙을 요구하지 않는다.
- AGENTS.md가 completed 폴더 위치를 완료 판정 기준으로 설명한다.
- AGENTS.md의 검증 단계가 테스트 작성/실행 기준을 포함한다.
