# Exec Plans

Last verified: 2026-04-26

코드 변경 작업의 계획을 저장하는 디렉터리다.

## Directories

- [active](./active): 진행 중인 계획
- [completed](./completed): 완료된 계획
- [templates](./templates): 생성 스크립트가 사용하는 템플릿

## Commands

- 생성: `pnpm exec-plan:create "<title>"`
- 검증: `pnpm exec-plan:verify`
- 완료 이동: `pnpm exec-plan:complete <file>`
- post-commit 처리: `pnpm exec-plan:post-commit`

## Rules

- 코드 변경 작업은 시작 전에 active EXEC_PLAN을 만든다.
- 완료된 계획의 `State`는 `Completed`로 바꾼다.
- active에서 completed로 옮기는 작업은 직접 하지 않고 스크립트로 수행한다.
- pre-commit hook은 코드 변경에 active EXEC_PLAN이 있는지 확인한다.
- post-commit hook은 `State: Completed`인 active EXEC_PLAN을 completed로 이동한다.
