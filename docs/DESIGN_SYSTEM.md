# Design System

Last verified: 2026-04-26

## 현재 사실

- shadcn 설정은 [../components.json](../components.json)에 있다.
- 토큰과 Tailwind v4 설정은 [../app/globals.css](../app/globals.css)에 있다.
- 재사용 UI는 [../components/ui](../components/ui)에 둔다.
- 현재 재사용 컴포넌트는 [Button](../components/ui/button.tsx)이다.

## 확인된 경계

- `components/ui`는 앱 독립적인 UI를 둔다.
- class 병합은 [../lib/utils.ts](../lib/utils.ts)의 `cn`을 사용한다.

## 확인 필요

- Storybook 사용 여부
- 컴포넌트 추가 기준
- visual regression 방식
