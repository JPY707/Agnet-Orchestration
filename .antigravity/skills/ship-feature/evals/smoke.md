# Smoke Tests — ship-feature

## Case 1: Small bugfix
- Input: fix null pointer in /src/utils; add regression test
- Expected: plan→change→verification→report→memory updated

## Case 2: Refactor
- Input: refactor component folder; ensure lint passes
- Expected: minimal diff, verification evidence, rollback notes
