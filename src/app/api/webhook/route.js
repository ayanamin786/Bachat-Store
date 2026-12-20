import { NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { fulfillOrder } from "@/lib/fulfillment";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Stripe calls this endpoint after payment events. The signature check proves
// the request really came from Stripe. This - not the /success redirect - is
// the source of truth for "this order was paid".
export async function POST(request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret || !process.env.STRIPE_SECRET_KEY) {
    console.error("Webhook called but STRIPE_WEBHOOK_SECRET / STRIPE_SECRET_KEY is not set.");
    return NextResponse.json({ error: "Webhook not configured." }, { status: 500 });
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Missing signature." }, { status: 400 });
  }

  // The RAW body is required for signature verification - do not parse it.
  const rawBody = await request.text();

  let event;
  try {
    event = getStripe().webhooks.constructEvent(rawBody, signature, secret);
  } catch (error) {
    console.error("Webhook signature verification failed:", error.message);
    return NextResponse.json({ error: "Invalid signature." }, { status: 400 });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object;
        if (session.payment_status === "paid") {
          await fulfillOrder(session);
        } else {
          // Delayed payment methods: wait for async_payment_succeeded.
          console.log(`[order pending] ${session.id} (${session.payment_status})`);
        }
        break;
      }
      case "checkout.session.async_payment_succeeded": {
        await fulfillOrder(event.data.object);
        break;
      }
      case "checkout.session.async_payment_failed": {
        console.log(`[payment failed] ${event.data.object.id}`);
        break;
      }
      default:
        break;
    }
  } catch (error) {
    // A non-2xx response makes Stripe retry the event later.
    console.error("Webhook handler failed:", error.message);
    return NextResponse.json({ error: "Handler failed." }, { status: 500 });
  }

  return NextResponse.json({ received: true });
}
