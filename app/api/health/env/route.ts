import { NextResponse } from "next/server";
import { checkRequiredEnv } from "@/lib/env-check";

export const runtime = "nodejs";

/**
 * Environment Variables Validation Endpoint
 *
 * 배포 후 환경 설정이 올바르게 구성되었는지 확인합니다.
 *
 * GET /api/health/env
 *
 * Response (200):
 * {
 *   "ok": true,
 *   "message": "All required environment variables are configured",
 *   "checked": 6
 * }
 *
 * Response (500):
 * {
 *   "ok": false,
 *   "error": "env_validation_failed",
 *   "missing": ["DATABASE_URL", "PAYPAL_CLIENT_SECRET"],
 *   "message": "Missing required environment variables: DATABASE_URL, PAYPAL_CLIENT_SECRET"
 * }
 */
export async function GET() {
  const result = checkRequiredEnv();

  if (!result.ok) {
    return NextResponse.json(
      {
        ok: false,
        error: "env_validation_failed",
        missing: result.missing,
        message: result.message,
      },
      { status: 500 }
    );
  }

  return NextResponse.json({
    ok: true,
    message: "All required environment variables are configured",
    checked: 6,
  });
}
