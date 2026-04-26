# Decisions

Last verified: 2026-04-26

지속되는 아키텍처, 프로세스, 의존성, workflow 결정을 기록한다.

## Active Decisions

| Date | Decision | Reason | Status |
|---|---|---|---|
| 2026-04-26 | 모든 package 명령은 pnpm을 사용한다. | `pnpm-lock.yaml`이 있고 의존성이 pnpm 구조로 설치되어 있다. | Active |
| 2026-04-26 | 초기 harness enforcement는 docs와 custom validation scripts로 시작한다. | 리포지터리가 작아 새 의존성 없이 확인 가능한 규칙만 강제하는 편이 안전하다. | Active |
| 2026-04-26 | `components/ui`는 app-agnostic으로 유지한다. | 현재 유일한 재사용 UI 경계이며 shadcn 설정과 연결되어 있다. | Active |

## 결정 추가 방법

미래 에이전트의 행동, 구조, 도구, 리뷰 기준에 영향을 주는 선택이면 한 줄을 추가한다.

## Superseded Decisions

아직 대체된 결정은 없다.
