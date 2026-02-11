---
name: skill-creator
description: Create a new Agent Skill folder with standard SKILL.md frontmatter, instructions, evals, and resources; use when the user asks to create a repeatable workflow as a skill.
compatibility:
  requires_network: false
  requires_terminal: false
allowed-tools:
  - file_read
  - file_write
---

# Skill: Skill Creator

## Triggers
- The user requests creating a new skill for a recurring workflow
- Need a portable SOP encourage Go Light/Run Deep

## Negative Triggers
- One-off brainstorming without repeatable steps
- Workflow is unclear or cannot be standardized

## Inputs
- skill name (kebab-case)
- trigger description
- inputs/outputs
- checkpoints (HITL) if any
- minimal evals (trigger set + smoke)

## Outputs
- `.antigravity/skills/<skill-name>/`
  - `SKILL.md`
  - `evals/trigger_set.md`, `evals/smoke.md`
  - optional `resources/`, `scripts/`
- memory updates + changelog + decisions if needed

## Procedure
1) Define `name` and a precise `description` for routing.
2) Write SOP: Plan → Execute → Verify → Record.
3) Add Safety: HITL checkpoints and policy constraints.
4) Add Examples: 3 short examples.
5) Add Evals:
   - Trigger set (9 sentences)
   - Smoke tests (2–3 cases)
6) Keep SKILL.md short; move long details to `resources/`.
7) Update memory + changelog; add decisions if standards change.

## Acceptance Criteria
- Skill folder created and discoverable via name/description
- Evals exist for regression
- Main SKILL.md remains concise
