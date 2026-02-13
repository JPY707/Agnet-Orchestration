import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

type Body = { email?: string };

function isEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: Request) {
  let body: Body;

  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "invalid_json" },
      { status: 400 }
    );
  }

  const email = (body.email ?? "").trim().toLowerCase();
  if (!email || !isEmail(email)) {
    return NextResponse.json(
      { ok: false, error: "invalid_email" },
      { status: 400 }
    );
  }

  try {
    const row = await prisma.waitlist.upsert({
      where: { email },
      update: { updatedAt: new Date() },
      create: { email },
    });
    return NextResponse.json({ ok: true, id: row.id, email: row.email });
  } catch (err: unknown) {
    console.error("waitlist error:", err);
    return NextResponse.json(
      { ok: false, error: "server_error" },
      { status: 500 }
    );
  }
}
