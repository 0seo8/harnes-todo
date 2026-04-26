# Tech Debt

Last verified: 2026-04-26

## Active Debt

| ID | Area | Description | Impact | Severity | Owner | Created | Target | Status |
|----|------|-------------|--------|----------|-------|---------|--------|--------|
| TD-001 | Tests | Vitest와 Playwright 설정은 있지만 `tests/unit` 또는 `tests/e2e` 테스트 파일은 없다. | 제품 동작 추가 시 회귀를 놓칠 수 있다. | Medium | Unassigned | 2026-04-26 | 첫 제품 기능과 함께 테스트 추가 | Active |
| TD-002 | CI | CI workflow를 찾지 못했다. | 검증이 로컬 실행에 의존한다. | Medium | Unassigned | 2026-04-26 | 저장소 호스팅/배포 방식 확인 후 CI 추가 | Needs verification |
| TD-003 | Product definition | starter route 외 제품 workflow가 문서화되어 있지 않다. | 에이전트가 acceptance criteria를 추론해야 한다. | Low | Unassigned | 2026-04-26 | 제품 범위 확인 후 `docs/product/README.md` 갱신 | Needs verification |

## Debt Categories

- 테스트 공백
- CI와 release automation
- 아키텍처 경계
- 디자인 시스템 coverage
- 보안/신뢰성 unknown
- 문서 freshness

## How to Add Debt

1. 안정적인 ID를 붙인다.
2. 구체적 gap을 적는다.
3. 사용자, 개발자, 에이전트 impact를 적는다.
4. severity와 owner를 정한다.
5. 관련 계획이나 PR을 연결한다.

## How to Retire Debt

1. 수정한다.
2. 관련 검증을 실행한다.
3. 항목을 Completed Debt로 옮긴다.
4. 동작이 바뀌면 문서나 검증 스크립트를 갱신한다.

## Agent Cleanup Prompt

[TECH_DEBT.md](./TECH_DEBT.md)를 읽고, 작은 active 항목 하나를 선택해 수정하고, tracker를 갱신한 뒤 관련 검증 명령을 실행하라.

## Completed Debt

완료된 부채는 아직 없다.
