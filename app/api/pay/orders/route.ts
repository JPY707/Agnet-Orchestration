import { NextResponse } from "next/server";

export const runtime = "nodejs"; // Ensure Node.js runtime for fetch/env access

export async function POST(req: Request) {
  try {
    const { plan } = await req.json();
    const amount = plan === "Pro" ? "29.00" : plan === "Team" ? "99.00" : "0.00";

    if (amount === "0.00") {
      return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
    }

    const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;
    const clientSecret = process.env.PAYPAL_CLIENT_SECRET;
    const baseUrl = process.env.PAYPAL_API_URL || "https://api-m.sandbox.paypal.com";

    if (!clientId || !clientSecret) {
      return NextResponse.json({ error: "Missing PayPal credentials" }, { status: 500 });
    }

    const auth = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");

    const payload = {
      intent: "CAPTURE",
      purchase_units: [
        {
          amount: { currency_code: "USD", value: amount },
          custom_id: plan, // Store plan info here
        },
      ],
    };

    const response = await fetch(`${baseUrl}/v2/checkout/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Basic ${auth}`,
      },
      body: JSON.stringify(payload),
    });

    const order = await response.json();
    return NextResponse.json(order);
  } catch (error) {
    console.error("PayPal Create Order Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
