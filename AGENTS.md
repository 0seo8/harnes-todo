# AGENTS.md

Last verified: 2026-04-26

이 문서는 에이전트가 코드 변경 작업을 시작하고 완료하는 최소 절차를 정의한다.

## Core Rule

기능 개발, 버그 수정, 리팩터링, 스크립트 변경, 설정 변경처럼 코드를 변경하는 모든 신규 작업은 먼저 EXEC_PLAN을 작성한다.

## Required Workflow

### 1. EXEC_PLAN 생성

1. 작업 시작 전에 `pnpm exec-plan:create "<title>"`를 실행한다.
2. 생성된 파일은 [docs/exec-plans/active](./docs/exec-plans/active)에 둔다.
3. 계획에는 목표, 변경 예상 파일, 실행 순서, 검증 방법, 완료 기준을 적는다.
4. 구현을 시작할 때 `State`를 `Active`로 둔다.
5. EXEC_PLAN의 완료 여부는 `State`와 파일 위치를 함께 본다. `active` 폴더의 `State: Completed`는 완료 이동 대기 상태이고, `completed` 폴더에 있으면 완료 보관 상태이다.

### 2. 구현

1. 계획에 적은 범위 안에서 변경한다.
2. 현재 경계는 `app -> components -> lib`이다.
3. 재사용 UI는 `components/ui`, 공유 유틸은 `lib`에 둔다.
4. 새 경계나 구조 규칙이 생기면 [ARCHITECTURE.md](./ARCHITECTURE.md)를 갱신한다.
5. 계획과 실제 변경이 달라지면 EXEC_PLAN을 갱신한다.

### 3. 검증

1. 기본 확인은 `pnpm agent:check`이다.
2. 변경 범위에 맞는 테스트를 작성하거나 갱신한다. 다음 중 하나라도 해당하면 테스트를 추가한다.
   - 사용자 동작, 상태 전환, 저장/로드, 검증 로직이 바뀐다.
   - 버그 수정으로 재발 방지 사례를 고정해야 한다.
   - 공유 유틸, 훅, 컴포넌트처럼 다른 코드가 의존하는 동작이 바뀐다.
3. 테스트를 작성하지 않는 경우에는 이유를 EXEC_PLAN과 최종 보고에 남긴다.
4. 테스트를 작성했거나 기존 테스트 영향이 있으면 `pnpm agent:test`를 실행한다.
5. 빌드 영향이 있으면 `pnpm agent:build`를 실행한다.
6. 문서 변경이 있으면 `pnpm agent:docs`를 실행한다.
7. 실행하지 못한 검증은 EXEC_PLAN과 최종 보고에 이유를 남긴다.

### 4. 완료

1. 완료 기준을 충족하면 EXEC_PLAN의 진행 로그와 검증 결과를 갱신한다.
2. EXEC_PLAN을 직접 completed 폴더로 이동하지 않는다.
3. 완료 이동 대상임을 표시하기 위해 EXEC_PLAN의 `State`를 `Completed`로 바꾼다.
4. completed 폴더 이동은 post-commit hook의 `pnpm exec-plan:post-commit` 스크립트가 수행한다.

## Automation Rules

- 반복되는 EXEC_PLAN 작업은 먼저 `scripts/`에 스크립트로 만든다.
- pre-commit hook은 코드 변경 commit에 active EXEC_PLAN이 있는지 확인한다.
- post-commit hook은 `State: Completed`인 active EXEC_PLAN을 completed로 이동한다.
- hook에서 실패한 검증은 우회하지 말고 원인을 수정한다.

## Source of Truth

- 현재 동작: 코드
- 명령어: [package.json](./package.json)
- 구조와 경계: [ARCHITECTURE.md](./ARCHITECTURE.md)
- 문서 색인: [docs/README.md](./docs/README.md)
- 작업 기록: [docs/exec-plans](./docs/exec-plans/README.md)
- 결정 기록: [docs/DECISIONS.md](./docs/DECISIONS.md)
- 기술 부채: [docs/TECH_DEBT.md](./docs/TECH_DEBT.md)

## Verification Commands

- 기본 확인: `pnpm agent:check`
- 문서 확인: `pnpm agent:docs`
- 테스트: `pnpm agent:test`
- 빌드: `pnpm agent:build`

## Escalation Rules

- 파괴적 작업, 보안, 인증, 배포, 데이터 손실 위험은 사람에게 먼저 확인한다.
- 검증 스크립트는 확인 가능한 사실만 실패 처리한다.
- 불확실한 규칙은 문서에 추가 검토 항목으로 남기고 코드 실패 조건으로 고정하지 않는다.
