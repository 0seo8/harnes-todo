# Execution Plan: Compress AGENTS EXEC_PLAN Workflow

Last verified: 2026-04-26

## Status

- State: Completed
- Owner: Codex
- Created: 2026-04-26
- Last updated: 2026-04-26
- Related issue / PR:

## Goal

AGENTS.md를 모든 코드 변경 작업의 EXEC_PLAN 작성 규칙 중심으로 압축하고, 반복되는 EXEC_PLAN 작업을 스크립트와 git hooks로 자동화한다.

## Non-goals

- 기존 앱 기능 변경
- exec plan 템플릿 전체 재설계
- CI 구성 추가

## Context

- AGENTS.md는 현재 절차 텍스트가 길고 일부 단계가 불필요하다.
- 사용자는 기능 개발, 버그 수정, 리팩터링 등 모든 코드 변경 신규 작업에 EXEC_PLAN 작성을 요구했다.
- active 계획을 completed로 옮기는 작업은 AI가 수동으로 하지 않고 스크립트로 수행해야 한다.

## Files Expected to Change

- `AGENTS.md`
- `package.json`
- `pnpm-lock.yaml`
- `scripts/*.mjs`
- `.husky/*`
- `docs/exec-plans/active/2026-04-26-compress-agents-exec-plan-workflow.md`

## Step-by-step Plan

1. AGENTS.md를 압축된 EXEC_PLAN 중심 규칙으로 재작성한다.
2. EXEC_PLAN 생성, 검증, 완료 이동, post-commit 처리를 스크립트로 추가한다.
3. husky를 추가하고 pre-commit/post-commit hook을 연결한다.
4. 문서와 package scripts를 검증한다.

## Verification Plan

- `pnpm agent:docs`
- `pnpm agent:check`
- 필요한 경우 `pnpm build`

## Rollback Plan

변경한 AGENTS.md, package.json, scripts, .husky 파일을 이전 상태로 되돌리고 husky 의존성을 제거한다.

## Progress Log

- 2026-04-26: 계획 생성 및 작업 시작.
- 2026-04-26: AGENTS.md 압축, EXEC_PLAN 스크립트, husky hook, 관련 문서 갱신.
- 2026-04-26: EXEC_PLAN 스크립트, 문서 검증, 기본 검증 통과.

## Completion Criteria

- AGENTS.md가 압축된 규칙으로 갱신된다.
- 반복 EXEC_PLAN 작업이 스크립트로 제공된다.
- pre-commit, post-commit hook이 package scripts를 통해 실행된다.
- 검증이 통과하거나 미실행 사유가 기록된다.
