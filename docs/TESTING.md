# Testing

Last verified: 2026-04-26

## 현재 도구

- lint: [../eslint.config.mjs](../eslint.config.mjs)
- typecheck: `pnpm typecheck`
- unit/component test: [../vitest.config.mts](../vitest.config.mts)
- e2e test: [../playwright.config.ts](../playwright.config.ts)
- build: `pnpm build`

## 현재 상태

- 테스트 파일은 아직 없다.
- `pnpm test`는 초기 상태를 위해 `--passWithNoTests`를 사용한다.

## 확인 필요

- 첫 제품 동작에 대한 테스트 위치
- accessibility 자동 테스트 여부
- CI test matrix
