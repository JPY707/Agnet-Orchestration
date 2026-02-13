import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";

export const runtime = "nodejs";

export async function POST(
  req: Request,
  props: { params: Promise<{ orderID: string }> } // Next 15+ Async params
) {
  try {
    const params = await props.params;
    const { orderID } = params;

    const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;
    const clientSecret = process.env.PAYPAL_CLIENT_SECRET;
    const baseUrl =
      process.env.PAYPAL_API_URL || "https://api-m.sandbox.paypal.com";

    if (!clientId || !clientSecret) {
      return NextResponse.json(
        { error: "Missing PayPal credentials" },
        { status: 500 }
      );
    }

    const auth = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");

    // 1. Capture order via PayPal API
    const response = await fetch(
      `${baseUrl}/v2/checkout/orders/${orderID}/capture`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Basic ${auth}`,
        },
      }
    );

    const captureData = await response.json();

    // 2. Handle DB Transaction
    if (captureData.status === "COMPLETED") {
      const purchaseUnit = captureData.purchase_units?.[0];
      const captureInfo = purchaseUnit?.payments?.captures?.[0];
      const payer = captureData.payer;

      const plan = purchaseUnit?.custom_id || "Unknown";
      const amount = captureInfo?.amount?.value || "0.00";
      const currency = captureInfo?.amount?.currency_code || "USD";
      const payerEmail = payer?.email_address;

      // Create Payment record
      const payment = await prisma.payment.create({
        data: {
          orderId: captureData.id, // PayPal Order ID
          status: "COMPLETED",
          amount,
          currency,
          plan,
          payerEmail,
          details: captureData as Prisma.InputJsonValue, // Store raw JSON response
        },
      });

      return NextResponse.json({ ok: true, payment });
    } else {
      console.error("PayPal Capture Failed:", captureData);
      return NextResponse.json(
        {
          ok: false,
          error: captureData.details?.[0]?.issue || "Capture Failed",
        },
        { status: 400 }
      );
    }
  } catch (error) {
    console.error("PayPal Capture Error:", error);
    return NextResponse.json(
      { ok: false, error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
