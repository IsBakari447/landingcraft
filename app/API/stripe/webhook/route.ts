import { NextResponse } from "next/server";

type StripeEvent = {
  type?: string;
  data?: {
    object?: unknown;
  };
};

export async function POST(req: Request) {
  const event = (await req.json().catch(() => null)) as StripeEvent | null;

  if (!event) {
    return NextResponse.json({ error: "Payload invalide." }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    // TODO: mettre a jour Supabase quand le modele de donnees abonnement sera pret.
  }

  return NextResponse.json({ received: true });
}
