# AGENTS.md

Last verified: 2026-04-26

에이전트용 짧은 목차다. 자세한 설명은 링크된 문서를 기준으로 한다.

## Purpose

- 리포지터리 구조, 검증 명령, 변경 기록 위치를 빠르게 찾는다.
- 팀원의 개발 방식을 강제하지 않는다.

## First 10 Minutes in This Repository

- 패키지 매니저: `pnpm`
- 구조: [ARCHITECTURE.md](./ARCHITECTURE.md)
- 문서 색인: [docs/README.md](./docs/README.md)
- 검증: [docs/harness/verification-loop.md](./docs/harness/verification-loop.md)

## Source of Truth

- 현재 동작: 코드
- 명령어: [package.json](./package.json)
- 구조와 경계: [ARCHITECTURE.md](./ARCHITECTURE.md)
- 작업 기록: [docs/exec-plans](./docs/exec-plans/README.md), [docs/DECISIONS.md](./docs/DECISIONS.md), [docs/TECH_DEBT.md](./docs/TECH_DEBT.md)

## How to Work

- 먼저 관련 코드와 문서를 확인한다.
- 확실한 사실만 문서와 스크립트로 고정한다.
- 취향이나 방식은 강제 규칙으로 만들지 않는다.

## Planning Rules

- 작은 작업은 인라인 계획으로 충분하다.
- 복잡하거나 위험한 작업은 [docs/exec-plans/active](./docs/exec-plans/active)에 계획을 남긴다.

## Implementation Rules

- 현재 경계: `app -> components -> lib`
- 재사용 UI: `components/ui`
- 공유 유틸: `lib`
- 새 경계가 생기면 [ARCHITECTURE.md](./ARCHITECTURE.md)를 갱신한다.

## Verification Rules

- 기본 확인: `pnpm agent:check`
- 문서 확인: `pnpm agent:docs`
- 테스트: `pnpm agent:test`
- 빌드: `pnpm agent:build`

## Pull Request Rules

- 변경 의도, 주요 변경, 실행한 검증, 남은 위험을 적는다.
- 실행하지 못한 검증은 이유를 적는다.

## Documentation Rules

- 오래될 수 있는 핵심 문서에는 `Last verified`를 둔다.
- 코드와 맞지 않는 문서는 수정하거나 확인 필요로 표시한다.

## Escalation Rules

- 파괴적 작업, 보안/인증/배포/데이터 손실 위험은 사람에게 확인한다.
- 검증 스크립트는 확인 가능한 사실만 실패 처리한다.

## Important Links

- [ARCHITECTURE.md](./ARCHITECTURE.md)
- [docs/README.md](./docs/README.md)
- [docs/FRONTEND.md](./docs/FRONTEND.md)
- [docs/DESIGN_SYSTEM.md](./docs/DESIGN_SYSTEM.md)
- [docs/QUALITY.md](./docs/QUALITY.md)
- [docs/RELIABILITY.md](./docs/RELIABILITY.md)
- [docs/SECURITY.md](./docs/SECURITY.md)
- [docs/TESTING.md](./docs/TESTING.md)
- [docs/EXECUTION_PLANS.md](./docs/EXECUTION_PLANS.md)
- [docs/DECISIONS.md](./docs/DECISIONS.md)
- [docs/TECH_DEBT.md](./docs/TECH_DEBT.md)
