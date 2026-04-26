# Execution Plans

Last verified: 2026-04-26

EXEC_PLAN은 코드 변경 작업의 목표, 범위, 검증, 완료 상태를 남기는 기록이다.

## Required

기능 개발, 버그 수정, 리팩터링, 스크립트 변경, 설정 변경처럼 코드를 변경하는 모든 신규 작업은 EXEC_PLAN이 필요하다.

## Location

- 진행 중: [exec-plans/active](./exec-plans/active)
- 완료됨: [exec-plans/completed](./exec-plans/completed)
- 템플릿: [exec-plans/templates](./exec-plans/templates)

## Commands

- `pnpm exec-plan:create "<title>"`
- `pnpm exec-plan:verify`
- `pnpm exec-plan:complete <file>`
- `pnpm exec-plan:post-commit`
