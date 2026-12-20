// Shipping rules shared by the checkout page (display) and the Stripe API
// route (the real charge). Keeping them in one file means both always agree.

export const FLAT_SHIPPING_CENTS = 999; // $9.99
export const FREE_SHIPPING_THRESHOLD_CENTS = 10000; // free at $100.00 and over

export function getShippingCents(subtotalCents) {
  if (subtotalCents <= 0) return 0;
  return subtotalCents >= FREE_SHIPPING_THRESHOLD_CENTS ? 0 : FLAT_SHIPPING_CENTS;
}

export const MAX_QUANTITY_PER_ITEM = 10;
export const MAX_DISTINCT_ITEMS = 20;
