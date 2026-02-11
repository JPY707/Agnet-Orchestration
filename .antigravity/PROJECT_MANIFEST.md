# PROJECT_MANIFEST (Antigravity Orchestration Standard) — Final v1.0

## 0) North Star
- Project: <프로젝트이름>
- Purpose: Antigravity OS Kit Final v1.0 기반 에이전트 오케스트레이션 표준 운영
- Intent: **Ship fast** while maintaining **Safe operations** and **Measurable improvement**.
- Default posture:
  - **READ-ONLY first**
  - External WRITE / deploy / destructive / budget override → **HITL approval required**
- Go Light, Run Deep:
  - Start with **Manifest + Memory**, then load skills/resources only when needed.
- Primary Goal: Antigravity Agent Orchestration Master (범용 표준 운영체계) 구축/문서화/템플릿화
- Secondary Goal: Demo workload로 OS 검증(제품 개발 아님)


---

## 1) Canonical Load Order (MUST FOLLOW)
1. `.antigravity/PROJECT_MANIFEST.md`
2. `.antigravity/memory/project_memory.md` (MUST READ FIRST)
3. Skill meta search: `.antigravity/skills/*/SKILL.md` (`name/description`)
4. Selected skill Instructions
5. Load `resources/`, `scripts/`, `evals/` only during execution

---

## 2) Mandatory Operating Loop
All work MUST follow: **Plan → Execute → Verify → Record**

### Plan MUST include
- Goal / Acceptance Criteria
- Scope (In/Out)
- Approach (steps)
- Risks/Unknowns
- Verification plan (use standard commands)
- Rollback method
- HITL needed? (which trigger and why)

### Verify MUST follow
- Use the project’s verification standard:
  - See `.antigravity/runtime/verification_standard.md`

---

## 3) Global Runtime Guardrails (HARD LIMITS)
- Max tool calls per task: **30**
- Max retries per error: **3**
- Max execution loops: **5**
- If exceeded: **STOP AND REPORT** with options

Failure ladder:
- L3(resources/scripts) fails → L2(Instructions) fallback → L1(meta re-route) → Human ask

Stop immediately if:
- requirements are ambiguous in a solution-changing way
- policy conflict exists
- destructive/external write without HITL
- budget/loop limits near breach

---

## 4) Human-in-the-Loop (HITL) — NON-NEGOTIABLE
Approval REQUIRED before:
- Any external WRITE (email, Slack, Notion, DB, payments, permissions)
- Any deploy/release/migration
- Any destructive action (delete, drop, truncate, irreversible edits)
- Any budget cap override

Approval request MUST include:
- What will change (1–3 bullets)
- Risk (1–2 bullets)
- Rollback plan (1–2 bullets)
- Exact commands/actions
- Expected outputs / success criteria

---

## 5) Security & Boundaries (Policy Sources)
Policies live in:
- `.antigravity/mcp/policies/paths.yml`
- `.antigravity/mcp/policies/commands.yml`
- `.antigravity/mcp/policies/network.yml`
- `.antigravity/mcp/policies/budgets.yml`
- `.antigravity/mcp/policies/allowed_tools.yml` (tool permission mapping REQUIRED)

Default stance:
- allowlist-first where feasible; denylist always enforced
- policy conflict → refuse and propose safe alternatives

---

## 6) Memory Architecture (MUST UPDATE)
### MUST READ FIRST
- `.antigravity/memory/project_memory.md`

### Update Protocol (end of every task)
1) Update `.antigravity/memory/project_memory.md`:
   - What changed (≤3 bullets)
   - What remains (≤3 bullets)
   - Risks/unknowns (≤2 bullets)
   - Next step for human (1 line)
2) Append `.antigravity/memory/changelog.md` (date + summary + key files)
3) If decision made/changed: append `.antigravity/memory/decisions.md`

Keep `project_memory.md` within ~1 page.

---

## 7) Artifact Standard (Every delivery MUST include)
1) Plan
2) Diff summary (files changed + why)
3) Verification (what ran + results; or why not)
4) Rollback (how to revert)
5) Memory update applied

Templates:
- `.antigravity/templates/plan.md`
- `.antigravity/templates/report.md`

---

## 8) Evaluation (Minimal Evals Standard)
For each skill:
- Trigger set: 9 sentences (on / paraphrase / off)
- Smoke tests: 2–3 cases
Store under: `.antigravity/skills/<skill>/evals/`

---

## 9) Progressive Governance (When to harden)
- Stage 1 (Read-only tools): enforce Limits + Memory + Artifact Standard
- Stage 2 (Write tools): add HITL + tool permission mapping + policies
- Stage 3 (Productized skills): expand evals + observability + regression discipline
