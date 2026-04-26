# Verification Loop

Last verified: 2026-04-26

## 실제 명령

| 목적 | 명령 |
|---|---|
| 개발 서버 | `pnpm dev` |
| lint | `pnpm lint` |
| typecheck | `pnpm typecheck` |
| test | `pnpm test` |
| e2e | `pnpm test:e2e` |
| build | `pnpm build` |
| 문서 생성 | `pnpm docs:generate` |
| 문서 검증 | `pnpm docs:validate` |
| 구조 검증 | `pnpm architecture:validate` |

## 에이전트용 묶음 명령

| 목적 | 명령 |
|---|---|
| 빠른 기본 확인 | `pnpm agent:check` |
| 테스트 | `pnpm agent:test` |
| 빌드 | `pnpm agent:build` |
| 문서 갱신/검증 | `pnpm agent:docs` |

## 현재 주의점

- `pnpm test`는 테스트 파일이 아직 없어 `--passWithNoTests`를 사용한다.
- UI workflow를 바꾸면 가능한 경우 `pnpm test:e2e`를 실행한다.
- Storybook은 설정되어 있지 않다.

## 실패 시

- 실패한 명령의 첫 번째 원인을 확인한다.
- 검증을 약화하지 않는다.
- 스크립트가 팀 취향을 강제한다고 판단되면 문서화된 사실 검증으로 축소한다.
