---
name: ship-feature
description: Implement a scoped feature or change safely using Plan→Execute→Verify→Record; use for build/modify/refactor/bugfix tasks requiring verification, rollback notes, and reporting.
compatibility:
  requires_network: false
  requires_terminal: true
allowed-tools:
  - terminal_read
  - terminal_exec
  - file_read
  - file_write
---

# Skill: Ship Feature (Plan→Execute→Verify→Record)

## Triggers
- Build a new feature with clear acceptance criteria
- Fix a bug or refactor with testable outcome
- Deliver changes with verification + rollback + report

## Negative Triggers
- Deploy/migrate/delete/external write without HITL
- Undefined requirements with no acceptance criteria

## Inputs
- Goal + acceptance criteria
- Constraints (time/quality/risk)
- Repo context (paths/stack)
- HITL triggers if any

## Outputs
- Plan + minimal diff
- Verification evidence (standard commands)
- Delivery report (template)
- Memory updates (project_memory + changelog; decisions if needed)

## Procedure
1) Plan using `.antigravity/templates/plan.md`
2) Execute minimal, reversible changes
3) Verify using `.antigravity/runtime/verification_standard.md`
4) Record using `.antigravity/templates/report.md` + memory updates

## Checkpoints (HITL)
- External WRITE / deploy / destructive / budget override → pause and request approval per `rules/30-hitl.md`

## Examples
1) "로그인 버튼 클릭 시 500 에러를 수정해줘"
2) "가격 섹션 UI를 리팩토링하고 접근성을 개선해줘"
3) "API 응답 캐싱을 추가하되, 테스트도 포함해줘"

## Acceptance Criteria
- Plan and report produced
- Verification executed or explicitly justified
- Memory updated
