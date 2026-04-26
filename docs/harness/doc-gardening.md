# Doc Gardening

Last verified: 2026-04-26

## 목적

문서가 코드와 어긋나지 않도록 유지한다. 개발 취향을 문서로 강제하지 않고, 리포지터리에서 확인 가능한 사실만 갱신한다.

## 실행 시점

- 구조, 명령어, 테스트, 보안 경계가 바뀔 때
- 문서 링크가 깨졌을 때
- 에이전트가 현재 구조를 잘못 이해했을 때

## 확인할 것

- [../../AGENTS.md](../../AGENTS.md)
- [../../ARCHITECTURE.md](../../ARCHITECTURE.md)
- [../README.md](../README.md)
- [../../package.json](../../package.json)
- [../../scripts](../../scripts)

## 완료 기준

- 문서가 현재 코드와 맞다.
- 확인 필요 항목이 명확하다.
- `pnpm docs:generate`와 `pnpm docs:validate`가 실행됐다.
