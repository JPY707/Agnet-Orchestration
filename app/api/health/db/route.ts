import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

export async function GET() {
  const t0 = Date.now();

  try {
    await prisma.$queryRaw`SELECT 1`;
    return NextResponse.json({
      ok: true,
      db: "connected",
      latency_ms: Date.now() - t0,
      now: new Date().toISOString(),
    });
  } catch (err) {
    console.error("health/db error:", err);
    return NextResponse.json(
      { ok: false, db: "error", latency_ms: Date.now() - t0 },
      { status: 500 }
    );
  }
}
