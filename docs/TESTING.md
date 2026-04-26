# Testing

Last verified: 2026-04-26

## 현재 도구

- lint: [../eslint.config.mjs](../eslint.config.mjs)
- typecheck: `pnpm typecheck`
- unit/component test: [../vitest.config.mts](../vitest.config.mts)
- e2e test: [../playwright.config.ts](../playwright.config.ts)
- build: `pnpm build`

## 현재 상태

- 단위/컴포넌트 테스트는 [../tests/unit](../tests/unit)에 둔다.
- `pnpm test`는 초기 상태와 점진적 도입을 위해 `--passWithNoTests`를 사용한다.

## 테스트 명명 규칙

- 테스트 명칭은 한글로 작성한다.
- 테스트 이름에는 작업할 것과 기대 결과를 함께 포함한다.
- 권장 형식은 `<작업>하면 <기대 결과>한다`이다.
- 예: `티켓을 생성하면 localStorage에 새 티켓을 저장한다`

## 확인 필요

- 첫 제품 동작에 대한 테스트 위치
- accessibility 자동 테스트 여부
- CI test matrix
