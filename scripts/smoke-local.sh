#!/usr/bin/env bash
set -euo pipefail

###############################################################################
# smoke-local.sh — 로컬 Next.js dev 서버를 기동하고 API smoke test를 수행한 뒤 종료
#
# 사용법:
#   chmod +x scripts/smoke-local.sh
#   ./scripts/smoke-local.sh
#
# 환경변수:
#   PORT (기본 3000) — dev 서버 포트
###############################################################################

PORT="${PORT:-3000}"
BASE="http://localhost:${PORT}"
PID_FILE="/tmp/smoke-local-next-dev.pid"

cleanup() {
  echo ""
  echo "==> Cleaning up..."
  if [[ -f "$PID_FILE" ]]; then
    local pid
    pid=$(cat "$PID_FILE")
    if kill -0 "$pid" 2>/dev/null; then
      kill "$pid" 2>/dev/null || true
      wait "$pid" 2>/dev/null || true
      echo "    Stopped dev server (PID $pid)"
    fi
    rm -f "$PID_FILE"
  fi
}
trap cleanup EXIT

echo "==> Starting Next.js dev server on port ${PORT}..."
npx next dev --port "$PORT" > /tmp/smoke-local-next-dev.log 2>&1 &
echo $! > "$PID_FILE"

# 서버가 준비될 때까지 대기 (최대 30초)
echo "==> Waiting for server to be ready..."
TRIES=0
MAX_TRIES=30
until curl -sf "${BASE}" > /dev/null 2>&1; do
  TRIES=$((TRIES + 1))
  if [[ $TRIES -ge $MAX_TRIES ]]; then
    echo "❌ Server failed to start within ${MAX_TRIES}s"
    echo "   Logs:"
    cat /tmp/smoke-local-next-dev.log
    exit 1
  fi
  sleep 1
done
echo "    Server ready (took ~${TRIES}s)"
echo ""

# ─── Test 1: Health DB ───────────────────────────────────────────────────────
echo "==> 1) Health DB (GET ${BASE}/api/health/db)"
HTTP_CODE=$(curl -s -o /tmp/smoke-health.json -w "%{http_code}" "${BASE}/api/health/db")
BODY=$(cat /tmp/smoke-health.json)

echo "    Status: ${HTTP_CODE}"
echo "    Body:   ${BODY}"

if [[ "$HTTP_CODE" != "200" ]]; then
  echo "❌ FAIL — expected 200, got ${HTTP_CODE}"
  exit 1
fi

if ! echo "$BODY" | grep -q '"ok":true'; then
  echo "❌ FAIL — response missing ok:true"
  exit 1
fi

echo "    ✅ PASS"
echo ""

# ─── Test 2: Waitlist POST ───────────────────────────────────────────────────
EMAIL="smoke+$(date +%s)@localhost.test"
echo "==> 2) Waitlist POST (${BASE}/api/waitlist) — email: ${EMAIL}"
HTTP_CODE=$(curl -s -o /tmp/smoke-waitlist.json -w "%{http_code}" \
  -X POST "${BASE}/api/waitlist" \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"${EMAIL}\"}")
BODY=$(cat /tmp/smoke-waitlist.json)

echo "    Status: ${HTTP_CODE}"
echo "    Body:   ${BODY}"

if [[ "$HTTP_CODE" != "200" ]]; then
  echo "❌ FAIL — expected 200, got ${HTTP_CODE}"
  exit 1
fi

if ! echo "$BODY" | grep -q '"ok":true'; then
  echo "❌ FAIL — response missing ok:true"
  exit 1
fi

echo "    ✅ PASS"
echo ""

# ─── Test 3: Waitlist upsert (same email) ────────────────────────────────────
echo "==> 3) Waitlist upsert (same email: ${EMAIL})"
HTTP_CODE=$(curl -s -o /tmp/smoke-waitlist-dup.json -w "%{http_code}" \
  -X POST "${BASE}/api/waitlist" \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"${EMAIL}\"}")
BODY=$(cat /tmp/smoke-waitlist-dup.json)

echo "    Status: ${HTTP_CODE}"
echo "    Body:   ${BODY}"

if [[ "$HTTP_CODE" != "200" ]]; then
  echo "❌ FAIL — upsert expected 200, got ${HTTP_CODE}"
  exit 1
fi

echo "    ✅ PASS"
echo ""

# ─── Test 4: Invalid email → 400 ─────────────────────────────────────────────
echo "==> 4) Invalid email (expect 400)"
HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" \
  -X POST "${BASE}/api/waitlist" \
  -H "Content-Type: application/json" \
  -d '{"email":"not-an-email"}')

echo "    Status: ${HTTP_CODE}"

if [[ "$HTTP_CODE" != "400" ]]; then
  echo "❌ FAIL — expected 400, got ${HTTP_CODE}"
  exit 1
fi

echo "    ✅ PASS"
echo ""

echo "════════════════════════════════════════════"
echo "✅ All local smoke tests passed!"
echo "════════════════════════════════════════════"
