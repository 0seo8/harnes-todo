# Reliability

Last verified: 2026-04-26

## 현재 사실

- 현재 홈 라우트는 데이터 의존성이 없다.
- route-level `loading.tsx`, `error.tsx`, `not-found.tsx`는 없다.
- logging, telemetry, error reporting 연동은 없다.

## 최소 기준

- 데이터 의존 UI는 loading, empty, error 상태를 설명할 수 있어야 한다.
- 오류를 조용히 삼키지 않는다.
- fallback은 사용자에게 사실대로 보여준다.

## 확인 필요

- retry 정책
- 관측성 도구
- 사용자 알림 방식
