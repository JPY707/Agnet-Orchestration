// app/api/health/db/route.ts
import { NextResponse } from "next/server";
import { Pool } from "pg";

// ✅ node 런타임 강제 (pg는 edge에서 동작 X)
export const runtime = "nodejs";

// ✅ DB URL 선택 규칙
// - 배포/서버리스: DATABASE_URL (Supabase Session Pooler 권장)
// - 로컬/마이그레이션: DIRECT_URL (Direct connection)
// 여기서는 둘 다 지원 (DATABASE_URL 우선)
const DB_URL = process.env.DATABASE_URL || process.env.DIRECT_URL;

export async function GET() {
  if (!DB_URL) {
    return NextResponse.json(
      {
        ok: false,
        error: "Missing DATABASE_URL (or DIRECT_URL). Check .env.local / Vercel env.",
      },
      { status: 500 }
    );
  }

  // ✅ 연결 풀 (요청마다 새 연결 생성 방지)
  const pool = new Pool({
    connectionString: DB_URL,
    // Supabase pooler/서버리스 환경에서 안정성 ↑
    ssl: { rejectUnauthorized: false },
    max: 1,
    idleTimeoutMillis: 10_000,
    connectionTimeoutMillis: 10_000,
  });

  const startedAt = Date.now();

  try {
    const client = await pool.connect();
    try {
      const result = await client.query<{ now: string }>("select now() as now");
      return NextResponse.json(
        {
          ok: true,
          db: "connected",
          now: result.rows?.[0]?.now ?? null,
          latency_ms: Date.now() - startedAt,
        },
        { status: 200 }
      );
    } finally {
      client.release();
      // pool 정리 (서버리스/개발환경에서 핸들 누수 방지)
      await pool.end();
    }
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : String(e);
    return NextResponse.json(
      {
        ok: false,
        db: "failed",
        error: message,
        latency_ms: Date.now() - startedAt,
      },
      { status: 500 }
    );
  }
}
