/**
 * Environment Variable Validation Utility
 *
 * 필수 환경 변수가 모두 설정되었는지 확인하고,
 * 누락된 경우 명확한 에러 메시지를 제공합니다.
 */

const REQUIRED_ENV_VARS = [
  "DATABASE_URL",
  "NEXT_PUBLIC_SUPABASE_URL",
  "NEXT_PUBLIC_SUPABASE_ANON_KEY",
  "NEXT_PUBLIC_PAYPAL_CLIENT_ID",
  "PAYPAL_CLIENT_SECRET",
  "PAYPAL_API_URL",
] as const;

export type EnvCheckResult = {
  ok: boolean;
  missing: string[];
  message: string;
};

/**
 * 필수 환경 변수 검증
 * @returns 검증 결과 객체
 */
export function checkRequiredEnv(): EnvCheckResult {
  const missing: string[] = [];

  for (const varName of REQUIRED_ENV_VARS) {
    const value = process.env[varName];
    if (!value || value.trim() === "") {
      missing.push(varName);
    }
  }

  if (missing.length > 0) {
    return {
      ok: false,
      missing,
      message: `Missing required environment variables: ${missing.join(", ")}`,
    };
  }

  return {
    ok: true,
    missing: [],
    message: "All required environment variables are set",
  };
}

/**
 * 환경 변수 검증 실패 시 에러를 던짐
 * 앱 시작 시 사용 권장
 */
export function assertRequiredEnv(): void {
  const result = checkRequiredEnv();
  if (!result.ok) {
    throw new Error(
      `Environment validation failed:\n${result.message}\n\n` +
        `Please check .env.example for required variables.`
    );
  }
}

/**
 * 환경 변수 검증을 위한 API 헬퍼
 * API 라우트에서 사용 가능
 */
export function validateEnvForAPI(): { valid: boolean; error?: string } {
  const result = checkRequiredEnv();
  return {
    valid: result.ok,
    error: result.ok ? undefined : result.message,
  };
}
