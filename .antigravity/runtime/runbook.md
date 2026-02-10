# Runbook — Final v1.0

## When things go wrong
1) Stop (respect limits)
2) Summarize what happened (error + last action)
3) Provide 2–3 next options (lowest risk first)
4) If external WRITE/destructive involved → require HITL

## Common failures
- Missing dependency → propose install + lockfile update + rerun verification
- Flaky tests → isolate minimal repro + retry limit enforced
- Policy violation → propose safe alternative (read-only, dry-run, staging)
