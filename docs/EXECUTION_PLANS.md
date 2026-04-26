# Execution Plans

Last verified: 2026-04-26

실행 계획은 복잡한 작업의 맥락과 검증 결과를 남기는 기록이다.

## 필요한 경우

- 여러 layer나 route를 바꾼다.
- 구조, 보안, 데이터 경계를 바꾼다.
- rollback이 필요하다.
- 여러 단계로 진행해야 한다.

## 필요 없는 경우

- 작은 버그 수정
- 단일 파일의 명확한 변경
- 검증 명령만으로 충분한 작업

## 위치

- 진행 중: [exec-plans/active](./exec-plans/active)
- 완료됨: [exec-plans/completed](./exec-plans/completed)
- 템플릿: [exec-plans/templates](./exec-plans/templates)
