# Exec Plans

Last verified: 2026-04-26

복잡한 작업 계획을 저장하는 디렉터리다.

## Directories

- [active](./active): 진행 중인 계획
- [completed](./completed): 완료된 계획
- [templates](./templates): 복사해서 쓰는 템플릿

## Rules

- 작은 작업은 인라인 계획으로 충분하다.
- 복잡하거나 위험한 작업은 `active/`에 계획 파일을 만든다.
- 완료 후 `completed/`로 옮긴다.
- 계획 파일은 PR과 함께 갱신한다.
