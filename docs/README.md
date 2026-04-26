# Documentation

Last verified: 2026-04-26

이 디렉터리는 에이전트가 리포지터리의 현재 사실을 찾기 위한 최소 지식 베이스다. 개발 방식이나 개인 취향을 강제하는 문서는 두지 않는다.

## 필수 문서

- [FRONTEND.md](./FRONTEND.md): 현재 프론트엔드 스택과 확인된 경계
- [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md): 재사용 UI와 토큰 위치
- [TESTING.md](./TESTING.md): 실제 테스트 도구와 명령
- [SECURITY.md](./SECURITY.md): secret, env, server/client 노출 위험
- [RELIABILITY.md](./RELIABILITY.md): 오류와 상태 처리 기준
- [QUALITY.md](./QUALITY.md): 강제 규칙이 아닌 품질 관찰 기준
- [EXECUTION_PLANS.md](./EXECUTION_PLANS.md): 복잡한 작업 기록 방식
- [DECISIONS.md](./DECISIONS.md): 오래 유지되는 결정
- [TECH_DEBT.md](./TECH_DEBT.md): 나중에 해결할 확인된 부채

## Harness 문서

- [harness/README.md](./harness/README.md): 현재 harness 구성 요약
- [harness/agent-workflow.md](./harness/agent-workflow.md): 에이전트 작업 흐름
- [harness/verification-loop.md](./harness/verification-loop.md): 로컬 검증 명령
- [harness/doc-gardening.md](./harness/doc-gardening.md): 문서 갱신 기준

## 생성 문서

- [generated](./generated/README.md): `pnpm docs:generate`로 갱신되는 색인

## 관리 원칙

- 문서는 현재 코드에서 확인한 사실을 짧게 기록한다.
- 불확실한 내용은 확인 필요로 남긴다.
- 반복 가능한 확인은 스크립트로 만들되, 팀의 개발 방식을 강제하지 않는다.
