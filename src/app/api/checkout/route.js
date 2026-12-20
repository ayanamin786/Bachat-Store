import { NextResponse } from "next/server";
import { getStripe, getSiteUrl, isStripeConfigured } from "@/lib/stripe";
import { getCatalogById } from "@/lib/serverCatalog";
import { toCents } from "@/lib/format";
import {
  getShippingCents,
  MAX_QUANTITY_PER_ITEM,
  MAX_DISTINCT_ITEMS,
} from "@/lib/shipping";
import { sanitizeCustomer, validateCheckoutForm } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function fail(message, status = 400, extra = {}) {
  return NextResponse.json({ error: message, ...extra }, { status });
}

// Turns whatever the browser sent into a clean [{ id, quantity }] list.
// Prices are NEVER read from the request body.
function parseItems(rawItems) {
  if (!Array.isArray(rawItems) || rawItems.length === 0) {
    return { error: "Your cart is empty." };
  }
  if (rawItems.length > MAX_DISTINCT_ITEMS) {
    return { error: `You can order at most ${MAX_DISTINCT_ITEMS} different products at once.` };
  }

  const quantities = new Map();
  for (const raw of rawItems) {
    const id = Number(raw?.id);
    const quantity = Number(raw?.quantity);
    if (!Number.isInteger(id) || id <= 0) {
      return { error: "One of the products in your cart is invalid." };
    }
    if (
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > MAX_QUANTITY_PER_ITEM
    ) {
      return {
        error: `Quantity must be a whole number between 1 and ${MAX_QUANTITY_PER_ITEM}.`,
      };
    }
    const total = (quantities.get(id) || 0) + quantity;
    if (total > MAX_QUANTITY_PER_ITEM) {
      return {
        error: `You can order at most ${MAX_QUANTITY_PER_ITEM} of each product.`,
      };
    }
    quantities.set(id, total);
  }

  return {
    items: [...quantities.entries()].map(([id, quantity]) => ({ id, quantity })),
  };
}

export async function POST(request) {
  if (!isStripeConfigured()) {
    return fail(
      "Payments are not configured yet. Add STRIPE_SECRET_KEY to .env.local and restart the server.",
      500
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return fail("Invalid request body.");
  }

  // 1. Validate customer details.
  const customer = sanitizeCustomer(body?.customer);
  const fieldErrors = validateCheckoutForm(customer);
  if (Object.keys(fieldErrors).length > 0) {
    return fail("Please correct the highlighted fields.", 400, { fieldErrors });
  }

  // 2. Validate product ids and quantities.
  const parsed = parseItems(body?.items);
  if (parsed.error) return fail(parsed.error);

  // 3. Fetch the REAL prices from FakeStore on the server.
  let catalog;
  try {
    catalog = await getCatalogById();
  } catch (error) {
    console.error("Catalogue fetch failed:", error.message);
    return fail(
      "We couldn't verify product prices right now. Please try again in a moment.",
      502
    );
  }

  const unknownIds = parsed.items
    .filter((item) => !catalog.has(item.id))
    .map((item) => item.id);
  if (unknownIds.length > 0) {
    return fail(
      "Some products in your cart are no longer available. Please remove them and try again.",
      400,
      { unknownIds }
    );
  }

  // 4. Calculate the true total on the server (in cents).
  const lineItems = [];
  let subtotalCents = 0;

  for (const { id, quantity } of parsed.items) {
    const product = catalog.get(id);
    const unitAmount = toCents(product.price);
    if (!Number.isInteger(unitAmount) || unitAmount <= 0) {
      return fail("A product in your cart has an invalid price.", 400);
    }
    subtotalCents += unitAmount * quantity;
    lineItems.push({
      quantity,
      price_data: {
        currency: "usd",
        unit_amount: unitAmount,
        product_data: {
          name: String(product.title).slice(0, 250),
          images: product.image ? [product.image] : undefined,
          metadata: { product_id: String(id) },
        },
      },
    });
  }

  const shippingCents = getShippingCents(subtotalCents);
  if (shippingCents > 0) {
    lineItems.push({
      quantity: 1,
      price_data: {
        currency: "usd",
        unit_amount: shippingCents,
        product_data: { name: "Standard shipping" },
      },
    });
  }
  const totalCents = subtotalCents + shippingCents;

  // 5. Create the Stripe Checkout Session.
  try {
    const siteUrl = getSiteUrl(request);
    const session = await getStripe().checkout.sessions.create({
      mode: "payment",
      line_items: lineItems,
      customer_email: customer.email,
      billing_address_collection: "auto",
      success_url: `${siteUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/cancel`,
      metadata: {
        customer_name: customer.fullName,
        customer_phone: customer.phone,
        shipping_address: customer.address,
        shipping_city: customer.city,
        shipping_postal_code: customer.postalCode,
        order_items: parsed.items.map((i) => `${i.id}x${i.quantity}`).join(","),
        subtotal_cents: String(subtotalCents),
        shipping_cents: String(shippingCents),
        total_cents: String(totalCents),
      },
    });

    if (!session.url) {
      return fail("Stripe did not return a checkout URL.", 502);
    }
    return NextResponse.json({ url: session.url, id: session.id });
  } catch (error) {
    console.error("Stripe session creation failed:", error.message);
    return fail(
      "We couldn't start the secure payment. Please try again in a moment.",
      502
    );
  }
}
