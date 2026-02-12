import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";

export const runtime = "nodejs";

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

function isValidEmail(email: string) {
  // ✅ 최소 안전 검증 (너무 빡빡하게 막지 않기)
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: Request) {
  try {
    const contentType = req.headers.get("content-type") || "";

    let email = "";

    if (contentType.includes("application/json")) {
      const body = (await req.json()) as unknown;
      if (typeof body === "object" && body !== null && "email" in body) {
        const v = (body as { email?: unknown }).email;
        if (typeof v === "string") email = v;
      }
    } else if (contentType.includes("application/x-www-form-urlencoded")) {
      const form = await req.formData();
      const v = form.get("email");
      if (typeof v === "string") email = v;
    }

    email = normalizeEmail(email);

    if (!email || !isValidEmail(email)) {
      return NextResponse.json(
        { ok: false, error: "INVALID_EMAIL" },
        { status: 400 }
      );
    }

    try {
      await prisma.waitlist.create({
        data: { email },
      });

      return NextResponse.json(
        { ok: true, status: "created", email },
        { status: 201 }
      );
    } catch (e: unknown) {
      // ✅ 중복 이메일 처리 (Prisma unique constraint)
      const maybe = e as { code?: string };
      if (maybe?.code === "P2002") {
        return NextResponse.json(
          { ok: true, status: "exists", email },
          { status: 200 }
        );
      }
      throw e;
    }
  } catch (err) {
    console.error("[/api/waitlist] error:", err);
    return NextResponse.json(
      { ok: false, error: "INTERNAL_ERROR" },
      { status: 500 }
    );
  }
}
