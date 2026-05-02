# Harness TODO

Last verified: 2026-04-26

Harness TODO는 작은 Next.js TODO 앱과, 에이전트가 변경 작업을 안전하게 수행하도록 돕는 repository harness를 함께 담은 저장소다. 앱 자체보다 중요한 축은 작업을 계획하고, 범위를 제한하고, 검증하고, 기록하게 만드는 harness 구조다.

## Harness가 하는 일

이 harness는 문서, 스크립트, git hook으로 구성된 최소 안전장치다.

- 코드 변경 작업 전에 EXEC_PLAN을 만들게 한다.
- 진행 중인 작업과 완료된 작업 기록을 `docs/exec-plans`에 남긴다.
- 에이전트가 구조, 검증 명령, source of truth 문서를 빠르게 찾게 한다.
- 코드 변경 commit에 active EXEC_PLAN이 있는지 hook으로 확인한다.
- 작업별 진행 로그, 검증 결과, 완료 기준을 계획 문서에 남기게 한다.

에이전트의 첫 진입점은 [AGENTS.md](./AGENTS.md)다.

## 구조

```text
app/                       Next.js App Router 엔트리
components/                기능 컴포넌트와 재사용 UI
lib/                       공유 유틸
docs/                      현재 저장소 사실과 harness 문서
docs/exec-plans/active     진행 중인 EXEC_PLAN
docs/exec-plans/completed  완료된 EXEC_PLAN 기록
docs/harness/              harness workflow와 검증 참고 문서
scripts/                   문서와 EXEC_PLAN 자동화
tests/                     단위/컴포넌트 테스트
.husky/                    git hook 엔트리
```

현재 구현 경계는 [ARCHITECTURE.md](./ARCHITECTURE.md)에 기록한다.

## 작업 흐름

코드 변경 작업은 다음 흐름을 따른다.

1. `pnpm exec-plan:create "<title>"`로 EXEC_PLAN을 만든다.
2. 계획은 `docs/exec-plans/active`에 두고 `State: Active`로 시작한다.
3. 계획에 적은 범위 안에서만 구현한다.
4. 변경 범위에 맞는 검증 명령을 실행한다.
5. 진행 로그와 검증 결과를 EXEC_PLAN에 기록한다.
6. 완료 기준을 충족하면 `State: Completed`로 바꾼다.
7. post-commit hook이 완료된 계획을 `docs/exec-plans/completed`로 이동한다.

자세한 규칙은 [docs/exec-plans/README.md](./docs/exec-plans/README.md)와 [docs/harness/agent-workflow.md](./docs/harness/agent-workflow.md)를 따른다.

## 검증

에이전트 작업에서는 묶음 명령을 우선 사용한다.

| 목적 | 명령 |
|---|---|
| 기본 확인 | `pnpm agent:check` |
| 테스트 | `pnpm agent:test` |
| 빌드 | `pnpm agent:build` |
| 문서 | `pnpm agent:docs` |

세부 명령 목록은 [docs/harness/verification-loop.md](./docs/harness/verification-loop.md)에 있다.

## 테스트 명명 규칙

테스트 규칙은 [docs/TESTING.md](./docs/TESTING.md)에 기록한다. 테스트 명칭은 한글로 작성하고, 이름 안에 작업할 것과 기대 결과를 함께 포함한다.

예:

```ts
it("티켓을 생성하면 localStorage에 새 티켓을 저장한다", () => {
  // ...
})
```

## 앱 실행

의존성을 설치하고 개발 서버를 실행한다.

```bash
pnpm install
pnpm dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 연다.

## 주요 문서

- [AGENTS.md](./AGENTS.md): 에이전트 필수 작업 절차
- [docs/README.md](./docs/README.md): 문서 색인
- [docs/harness/README.md](./docs/harness/README.md): harness 목적과 범위
- [docs/EXECUTION_PLANS.md](./docs/EXECUTION_PLANS.md): EXEC_PLAN 개요
- [docs/TESTING.md](./docs/TESTING.md): 테스트 도구와 명명 규칙
- [docs/DECISIONS.md](./docs/DECISIONS.md): 오래 유지되는 결정
- [docs/TECH_DEBT.md](./docs/TECH_DEBT.md): 확인된 후속 작업
# harnes-todo
# harnes-todo
# harnes-todo
# harnes-todo
