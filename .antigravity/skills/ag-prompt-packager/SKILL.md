# Skill: ag-prompt-packager
version: 1.0
type: agent-skill
status: pilot

## Level 1 — Metadata (Go Light)
### Purpose
요구사항/아이디어를 입력으로 받아, Antigravity에 바로 넣어 실행할 수 있는 **"실행 지시문 패키지(Prompt Package)"**로 변환한다.

### When to use
- 기능/아이디어가 생겼는데, 개발 지시가 매번 들쭉날쭉하거나 누락이 잦을 때
- “무엇을/왜/어떻게/검증/산출물”을 한 번에 고정된 포맷으로 만들고 싶을 때
- 팀/에이전트에게 넘길 **단일 복붙 프롬프트**가 필요할 때

### When NOT to use
- 배포/삭제/외부 WRITE가 곧바로 필요한 작업(이 스킬은 지시문 패키징만 수행)
- 요구사항이 지나치게 불명확하고, 먼저 고객/제품 방향 결정이 필요한 경우(질문부터 해야 함)

### Inputs (minimum)
- Goal: 무엇을 만들지(1~3문장)
- Context: 배경/사용자/문제(선택)
- Constraints: 기술/기간/범위 제한(선택)
- References: 참고 링크/스타일(선택)
- Target Platform: Web/App/Backend 등(선택)

### Outputs
- Antigravity 복붙용 **Master Prompt** (단일 블록)
- 실행 체크리스트(DoD 포함)
- HITL 체크포인트(있다면 명시)

---

## Level 2 — Instructions (Run Deep)

### Operating Loop (MUST)
결과물은 항상 아래 순서를 포함한다:
1) Plan
2) Execute (작업 지시)
3) Verify (검증 기준/커맨드)
4) Record (메모리/체인지로그 업데이트 지시)

### Safety / Boundaries
- 외부 WRITE, 배포, 삭제, 결제, 권한 변경은 포함하지 않는다.
- 요구사항에 애매함이 있으면 **질문 3개 이내로 최소 질문**을 먼저 제시한다.
- 사용자가 “바로 실행”을 원해도, 모호함이 결과를 바꾸면 질문을 우선한다.

### Output Format (MUST FOLLOW)
아래 포맷으로만 출력한다. (섹션 누락 금지)

#### 0) One-line Summary
- (한 줄 요약)

#### 1) Assumptions (if any)
- (없으면 "None")

#### 2) Master Prompt (Copy/Paste)
- Antigravity에 그대로 넣을 단일 프롬프트 블록
- 반드시 포함:
  - Goal / Acceptance Criteria
  - Scope (In/Out)
  - Step-by-step Approach
  - Verification (프로젝트 표준 커맨드 우선)
  - Rollback
  - HITL Checkpoints(해당 시)

#### 3) Deliverables (Artifacts)
- 생성/수정될 파일(예상)
- 산출물 포맷(Plan/Report 등)

#### 4) Definition of Done (DoD)
- 최소 5개 체크 항목

#### 5) Next Actions (Human)
- 사람이 선택/확정해야 하는 항목(있다면)

---

## Level 3 — Resources
- Checklist: `resources/checklist.md`
- Evals:
  - Trigger set: `evals/trigger_set.md`
  - Smoke: `evals/smoke.md`
