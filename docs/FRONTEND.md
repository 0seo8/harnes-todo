# Frontend

Last verified: 2026-04-26

## 현재 사실

- Next.js App Router를 사용한다.
- React 19와 TypeScript strict mode를 사용한다.
- 루트 레이아웃은 [../app/layout.tsx](../app/layout.tsx)다.
- 홈 라우트는 [../app/page.tsx](../app/page.tsx)다.
- 전역 스타일은 [../app/globals.css](../app/globals.css)다.

## 확인된 경계

- 기본은 Server Component다.
- 검증 시점에 Client Component, Server Action, route handler, middleware는 없다.
- TanStack Query와 API SDK는 없다.

## 확인 필요

- 제품 route
- 데이터 fetching 방식
- form 처리 방식
- 인증/세션 경계
