#!/usr/bin/env bash
set -euo pipefail

###############################################################################
# smoke-prod.sh — Production Environment Smoke Test (Auto Success/Failure)
#
# Usage:
#   chmod +x scripts/smoke-prod.sh
#   ./scripts/smoke-prod.sh
#
# Environment Variables:
#   PROD (default: https://go-light-run-deep.vercel.app) — Production URL
###############################################################################

PROD="${PROD:-https://go-light-run-deep.vercel.app}"
FAILED=0

echo "════════════════════════════════════════════"
echo "🔍 Running Production Smoke Tests"
echo "════════════════════════════════════════════"
echo "PROD = $PROD"
echo ""

# ─── Test 1: Health DB ───────────────────────────────────────────────────────
echo "==> Test 1/4: Health DB (GET $PROD/api/health/db)"
HTTP_CODE=$(curl -s -o /tmp/smoke-prod-health.json -w "%{http_code}" "$PROD/api/health/db")
BODY=$(cat /tmp/smoke-prod-health.json)

echo "    Status: $HTTP_CODE"
echo "    Body:   $BODY"

if [[ "$HTTP_CODE" != "200" ]]; then
  echo "    ❌ FAIL — expected 200, got $HTTP_CODE"
  FAILED=1
else
  if echo "$BODY" | grep -q '"ok":true'; then
    echo "    ✅ PASS"
  else
    echo "    ❌ FAIL — response missing ok:true"
    FAILED=1
  fi
fi
echo ""

# ─── Test 2: Environment Check ───────────────────────────────────────────────
echo "==> Test 2/4: Environment Check (GET $PROD/api/health/env)"
HTTP_CODE=$(curl -s -o /tmp/smoke-prod-env.json -w "%{http_code}" "$PROD/api/health/env")
BODY=$(cat /tmp/smoke-prod-env.json)

echo "    Status: $HTTP_CODE"
echo "    Body:   $BODY"

if [[ "$HTTP_CODE" != "200" ]]; then
  echo "    ❌ FAIL — expected 200, got $HTTP_CODE"
  FAILED=1
else
  if echo "$BODY" | grep -q '"ok":true'; then
    echo "    ✅ PASS"
  else
    echo "    ❌ FAIL — environment validation failed"
    FAILED=1
  fi
fi
echo ""

# ─── Test 3: Waitlist POST ───────────────────────────────────────────────────
EMAIL="smoke+$(date +%s)@example.com"
echo "==> Test 3/4: Waitlist POST ($PROD/api/waitlist)"
echo "    Email: $EMAIL"
HTTP_CODE=$(curl -s -o /tmp/smoke-prod-waitlist.json -w "%{http_code}" \
  -X POST "$PROD/api/waitlist" \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"$EMAIL\"}")
BODY=$(cat /tmp/smoke-prod-waitlist.json)

echo "    Status: $HTTP_CODE"
echo "    Body:   $BODY"

if [[ "$HTTP_CODE" != "200" ]]; then
  echo "    ❌ FAIL — expected 200, got $HTTP_CODE"
  FAILED=1
else
  if echo "$BODY" | grep -q '"ok":true'; then
    echo "    ✅ PASS"
  else
    echo "    ❌ FAIL — response missing ok:true"
    FAILED=1
  fi
fi
echo ""

# ─── Test 4: Invalid Email → 400 ─────────────────────────────────────────────
echo "==> Test 4/4: Invalid Email (expect 400)"
HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" \
  -X POST "$PROD/api/waitlist" \
  -H "Content-Type: application/json" \
  -d '{"email":"not-an-email"}')

echo "    Status: $HTTP_CODE"

if [[ "$HTTP_CODE" != "400" ]]; then
  echo "    ❌ FAIL — expected 400, got $HTTP_CODE"
  FAILED=1
else
  echo "    ✅ PASS"
fi
echo ""

# ─── Final Result ────────────────────────────────────────────────────────────
if [[ $FAILED -eq 0 ]]; then
  echo "════════════════════════════════════════════"
  echo "✅ All production smoke tests passed!"
  echo "════════════════════════════════════════════"
  exit 0
else
  echo "════════════════════════════════════════════"
  echo "❌ Some tests failed"
  echo "════════════════════════════════════════════"
  exit 1
fi
