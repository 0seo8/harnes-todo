# Harness

Last verified: 2026-04-26

## 목적

이 harness는 에이전트가 리포지터리를 안전하게 이해하고 검증하도록 돕는 최소 장치다. 팀원의 개발 방식, 커밋 방식, 리뷰 스타일을 강제하지 않는다.

## 유지할 것

- 짧은 진입점: [../../AGENTS.md](../../AGENTS.md)
- 구조 지도: [../../ARCHITECTURE.md](../../ARCHITECTURE.md)
- 검증 명령: [verification-loop.md](./verification-loop.md)
- 복잡한 작업 기록: [../exec-plans](../exec-plans/README.md)
- 결정/부채 기록: [../DECISIONS.md](../DECISIONS.md), [../TECH_DEBT.md](../TECH_DEBT.md)
- 문서와 구조 검증 스크립트: [../../scripts](../../scripts)

## 제거한 것

- 상황별 프롬프트 모음
- 긴 리뷰 체크리스트
- 세부 프레임워크 하위 문서
- 팀 취향으로 해석될 수 있는 강한 작업 방식 문서

## 현재 리포지터리 사실

- 단일 Next.js App Router 앱이다.
- 패키지 매니저는 pnpm이다.
- 주요 경계는 `app`, `components/ui`, `lib`다.
- 테스트와 E2E 설정은 있지만 테스트 파일은 아직 없다.
- CI, Storybook, 인증, API SDK는 확인되지 않았다.
