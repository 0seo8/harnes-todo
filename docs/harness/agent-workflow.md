# Agent Workflow

Last verified: 2026-04-26

이 문서는 에이전트용 최소 작업 순서다. 사람 팀원의 개발 방식을 강제하지 않는다.

## 1. 확인

- [AGENTS.md](../../AGENTS.md)를 읽는다.
- 관련 코드와 문서를 확인한다.
- 추측이 필요한 내용은 확인 필요로 남긴다.

## 2. 계획

- 작은 작업은 인라인 계획으로 충분하다.
- 복잡하거나 위험한 작업은 [exec-plans](../exec-plans/README.md)에 기록한다.

## 3. 구현

- 현재 코드의 경계와 import 방향을 따른다.
- 새 규칙은 코드에서 확인 가능한 경우에만 추가한다.

## 4. 검증

- [verification-loop.md](./verification-loop.md)의 명령을 사용한다.
- 실행하지 못한 검증은 이유를 남긴다.

## 5. 기록

- 오래 유지되는 결정은 [DECISIONS.md](../DECISIONS.md)에 남긴다.
- 나중에 처리할 부채는 [TECH_DEBT.md](../TECH_DEBT.md)에 남긴다.
