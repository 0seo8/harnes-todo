# Execution Plan: Improve README harness system overview

Last verified: 2026-04-26

## Status

- State: Completed
- Owner: Codex
- Created: 2026-04-26
- Last updated: 2026-04-26
- Related issue / PR:

## Goal

README.md를 harness 시스템 소개 중심으로 개선한다.

## Non-goals

- 앱 기능이나 UI 코드는 변경하지 않는다.
- harness 자동화 스크립트의 동작은 변경하지 않는다.

## Context

- 현재 README.md는 create-next-app 기본 문서다.
- 저장소에는 AGENTS.md, docs/harness, docs/exec-plans, 검증 스크립트로 구성된 harness 시스템이 있다.
- README는 새 진입자가 harness의 구조와 작업 흐름을 빠르게 이해하는 첫 문서가 되어야 한다.

## Files Expected to Change

- `README.md`
- `docs/exec-plans/active/2026-04-26-improve-readme-harness-system-overview.md`

## Step-by-step Plan

1. 현재 README와 harness 관련 문서를 확인한다.
2. README를 harness 목적, 구조, workflow, 검증 명령, 앱 실행 순서 중심으로 재작성한다.
3. 문서 검증을 실행한다.
4. EXEC_PLAN에 검증 결과를 기록하고 완료 상태로 바꾼다.

## Verification Plan

- `pnpm agent:docs`

## Rollback Plan

문제가 생기면 README.md 변경만 되돌린다.

## Progress Log

- 2026-04-26: EXEC_PLAN 생성 및 README/harness 문서 조사 시작.
- 2026-04-26: README.md를 harness 시스템 소개 중심의 한국어 문서로 재작성함.
- 2026-04-26: 문서 생성과 문서 검증을 실행함.

## Verification Results

- `node scripts\generate-docs.mjs`: passed.
- `node scripts\validate-docs.mjs`: passed with 9 existing documentation warnings.

## Open Questions

- 없음.

## Completion Criteria

- README가 harness 시스템의 목적과 구조를 소개한다.
- README가 EXEC_PLAN, hook, 검증 명령, 주요 문서 위치를 안내한다.
- 문서 검증이 통과한다.
