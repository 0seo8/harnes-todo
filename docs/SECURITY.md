# Security

Last verified: 2026-04-26

## 현재 사실

- project source에서 `process.env.*` 참조를 찾지 못했다.
- 인증, 세션, API SDK, route handler는 없다.
- Client Component는 검증 시점에 없다.

## 최소 기준

- secret은 client bundle, 문서, log, generated file에 넣지 않는다.
- 비공개 env var는 서버 경계에서만 읽는다.
- `NEXT_PUBLIC_` env var는 공개 값일 때만 사용한다.

## 확인 필요

- 인증/세션 모델
- API boundary
- logging 정책
