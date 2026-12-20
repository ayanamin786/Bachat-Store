import { getStripe } from "@/lib/stripe";

// SERVER-ONLY. Called from the webhook ONLY after Stripe has confirmed a paid
// Checkout Session. This is the single place where an order becomes "real".
//
// The project intentionally has no database, so confirmed orders are written
// to the server log. Stripe retries webhooks, so anything you add here (saving
// to a DB, sending an email) must be idempotent - key it on session.id.
export async function fulfillOrder(session) {
  const lineItems = await getStripe().checkout.sessions.listLineItems(
    session.id,
    { limit: 100 }
  );

  const order = {
    sessionId: session.id,
    paymentStatus: session.payment_status,
    email: session.customer_details?.email || session.customer_email,
    amountTotal: session.amount_total,
    currency: session.currency,
    customer: {
      name: session.metadata?.customer_name,
      phone: session.metadata?.customer_phone,
      address: session.metadata?.shipping_address,
      city: session.metadata?.shipping_city,
      postalCode: session.metadata?.shipping_postal_code,
    },
    items: lineItems.data.map((item) => ({
      description: item.description,
      quantity: item.quantity,
      amountTotal: item.amount_total,
    })),
  };

  console.log("[order confirmed]", JSON.stringify(order));
  return order;
}
