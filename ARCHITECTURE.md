# Architecture

Last verified: 2026-04-26

## System Overview

이 리포지터리는 작은 단일 Next.js App Router 프론트엔드 앱이다. 현재 런타임 표면은 루트 레이아웃, 홈 페이지, 전역 Tailwind/shadcn 스타일, 재사용 Button, 공유 유틸 하나로 구성된다.

## Application Map

- [app/layout.tsx](./app/layout.tsx): 루트 HTML, `lang="ko"`, Geist 폰트, 전역 CSS import.
- [app/page.tsx](./app/page.tsx): `/` 홈 라우트. 현재 빈 `main`을 중앙 정렬한다.
- [app/globals.css](./app/globals.css): Tailwind CSS v4, shadcn 테마 변수, 다크 모드 변수, base 스타일.
- [public](./public): Next.js starter 정적 파일.

검증 시점에 route handler, middleware, API route, `not-found`, `loading`, `error` 라우트 파일은 없었다.

## Package Map

- 루트 패키지: [package.json](./package.json)
- 패키지 매니저: [pnpm-lock.yaml](./pnpm-lock.yaml)이 있으므로 pnpm
- 설정 파일: [next.config.ts](./next.config.ts), [tsconfig.json](./tsconfig.json), [eslint.config.mjs](./eslint.config.mjs)
- 테스트 설정: [vitest.config.mts](./vitest.config.mts), [playwright.config.ts](./playwright.config.ts)
- UI 설정: [components.json](./components.json)

## Domain Map

아직 제품 도메인 코드는 없다. 현재 책임 구분은 다음과 같다.

- `app/`: 라우트와 페이지 조합
- `components/ui/`: 앱에 독립적인 재사용 UI
- `lib/`: 공유 유틸

## Layering Rules

1. `app/`은 `components/`와 `lib/`를 import할 수 있다.
2. `components/ui/`는 `lib/`와 UI primitive 라이브러리를 import할 수 있다.
3. `lib/`는 `app/` 또는 `components/`에 의존하지 않는다.
4. 재사용 UI는 라우트별 문구, 상태, 데이터 fetching에 의존하지 않는다.

## Dependency Direction

허용 방향:

```txt
app -> components -> lib
app -> lib
components/ui -> lib
```

금지 방향:

```txt
lib -> app
lib -> components
components/ui -> app
components/ui -> route-specific code
```

[scripts/validate-architecture.mjs](./scripts/validate-architecture.mjs)가 이 규칙을 보수적으로 확인한다.

## Runtime Boundaries

기본은 Server Component다. 브라우저 API, 상태, effect, 이벤트 핸들러, 클라이언트 전용 라이브러리가 필요할 때만 `"use client"`를 추가한다.

## Server / Client Boundaries

- 검증 시점에 Client Component는 없었다.
- 검증 시점에 Server Action은 없었다.
- Client Component는 Node built-in, 비공개 env var, 서버 전용 모듈을 import하지 않는다.

## Data Fetching Boundaries

검증 시점에 데이터 fetching 계층, API SDK, TanStack Query 사용은 없었다. 추가 시 서버 전용 호출과 브라우저 안전 호출을 문서화한다.

## Error Handling Boundaries

검증 시점에 `error.tsx`, `not-found.tsx`, `loading.tsx`는 없었다. 데이터 의존 라우트가 생기면 App Router 규칙에 맞춰 상태 파일을 추가한다.

## Design System Boundaries

- 재사용 UI: [components/ui](./components/ui)
- 토큰: [app/globals.css](./app/globals.css)
- shadcn 설정: [components.json](./components.json)

`components/ui/`는 app-specific copy, route, data fetching, feature state를 import하지 않는다.

## Testing Strategy

- Unit/component: Vitest + jsdom, `tests/unit/**/*.test.{ts,tsx}`
- E2E: Playwright, `tests/e2e`
- Lint: `pnpm lint`
- Typecheck: `pnpm typecheck`
- Build: `pnpm build`

검증 시점에 테스트 파일은 없었다.

## Known Architectural Risks

- 제품 도메인 구조가 아직 없어 향후 폴더가 임의로 늘어날 수 있다.
- 테스트 설정은 있지만 테스트 파일이 없다.
- CI 설정을 찾지 못했다.
- 인증, 세션, API 경계는 아직 없다.

## How Agents Should Modify Architecture

- route, domain folder, API client, server action, middleware, auth, shared package를 추가하면 이 문서를 갱신한다.
- 새 경계 검증은 코드에서 확인 가능한 규칙만 실패 처리한다.
- 불확실한 규칙은 먼저 warning으로 둔다.
- 지속되는 선택은 [docs/DECISIONS.md](./docs/DECISIONS.md)에 기록한다.
