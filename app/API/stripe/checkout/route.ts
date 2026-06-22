import { NextResponse } from "next/server";

export async function POST() {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  const priceId = process.env.STRIPE_PRICE_ID;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

  if (!secretKey || !priceId || !siteUrl) {
    return NextResponse.json(
      { error: "Configuration Stripe incomplete." },
      { status: 500 },
    );
  }

  const body = new URLSearchParams({
    mode: "subscription",
    "line_items[0][price]": priceId,
    "line_items[0][quantity]": "1",
    success_url: `${siteUrl}/dashboard?billing=success`,
    cancel_url: `${siteUrl}/billing?canceled=true`,
  });

  const response = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${secretKey}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body,
  });

  const session = await response.json();

  if (!response.ok) {
    return NextResponse.json(
      { error: session.error?.message || "Erreur Stripe." },
      { status: response.status },
    );
  }

  return NextResponse.json({ url: session.url });
}
