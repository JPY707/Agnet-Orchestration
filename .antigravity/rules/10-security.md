# Security & Boundaries — Final v1.0

## Principles
- Default to **READ-ONLY**.
- External WRITE / deploy / destructive / budget override → **HITL required**.

## Enforced Policies
- `.antigravity/mcp/policies/*` are the source of truth.
- If a request violates policy: refuse and propose safe alternatives.

## Cost Safety
- Respect budgets/limits; on exceed: STOP AND REPORT.
