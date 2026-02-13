#!/usr/bin/env bash
set -euo pipefail

###############################################################################
# verify-all.sh — Integrated Verification Workflow
#
# Runs all pre-deployment checks sequentially:
#   1. Environment Variables Check
#   2. TypeScript Type Check
#   3. ESLint Check
#   4. Next.js Build
#   5. Local Smoke Test
#
# Usage:
#   chmod +x scripts/verify-all.sh
#   ./scripts/verify-all.sh
#
# For CI/CD:
#   ./scripts/verify-all.sh && echo "All checks passed"
###############################################################################

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"

echo "════════════════════════════════════════════"
echo "🔍 Running Full Verification Suite"
echo "════════════════════════════════════════════"
echo ""

# ─── 1. Environment Check ────────────────────────────────────────────────────
echo "==> Step 1/5: Environment Variables Check"
if [[ -f "$PROJECT_ROOT/.env.local" ]]; then
  echo "    ✓ .env.local exists"
else
  echo "    ⚠️  WARNING: .env.local not found"
  echo "    Make sure environment variables are set in your deployment platform"
fi
echo ""

# ─── 2. TypeScript Type Check ────────────────────────────────────────────────
echo "==> Step 2/5: TypeScript Type Check"
if npm run type-check; then
  echo "    ✅ PASS"
else
  echo "    ❌ Type check failed"
  exit 1
fi
echo ""

# ─── 3. ESLint Check ─────────────────────────────────────────────────────────
echo "==> Step 3/5: ESLint Check"
if npm run lint; then
  echo "    ✅ PASS"
else
  echo "    ❌ Lint check failed"
  exit 1
fi
echo ""

# ─── 4. Next.js Build ────────────────────────────────────────────────────────
echo "==> Step 4/5: Next.js Build"
if npm run build; then
  echo "    ✅ PASS"
else
  echo "    ❌ Build failed"
  exit 1
fi
echo ""

# ─── 5. Local Smoke Test ─────────────────────────────────────────────────────
echo "==> Step 5/5: Local Smoke Test"
if "${SCRIPT_DIR}/smoke-local.sh"; then
  echo "    ✅ PASS"
else
  echo "    ❌ Smoke test failed"
  exit 1
fi
echo ""

# ─── All Checks Passed ───────────────────────────────────────────────────────
echo "════════════════════════════════════════════"
echo "✅ All verification steps passed!"
echo "════════════════════════════════════════════"
echo ""
echo "Next steps:"
echo "  1. Commit your changes: git add . && git commit"
echo "  2. Push to GitHub: git push"
echo "  3. Wait for Vercel Preview deployment"
echo "  4. Run production smoke test: ./scripts/smoke-prod.sh"
echo ""
