#!/usr/bin/env bash
set -euo pipefail

# 기본 PROD(대표님 Alias). 필요하면 실행 시 PROD=... 로 덮어쓰기 가능
PROD="${PROD:-https://go-light-run-deep.vercel.app}"

echo "==> PROD = $PROD"
echo

echo "==> 1) Health DB"
curl -sS -i "$PROD/api/health/db"
echo -e "\n"

echo "==> 2) Waitlist POST"
EMAIL="test+$(date +%s)@example.com"
curl -sS -i -X POST "$PROD/api/waitlist" \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"$EMAIL\"}"
echo -e "\n"

echo "✅ Smoke test done."
