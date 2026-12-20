const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

// Format a price given in dollars, e.g. 109.95 -> "$109.95"
export function formatPrice(dollars) {
  return usd.format(Number(dollars) || 0);
}

// Format an amount given in cents, e.g. 10995 -> "$109.95"
export function formatCents(cents) {
  return usd.format((Number(cents) || 0) / 100);
}

// Convert dollars to integer cents safely (avoids floating point drift).
export function toCents(dollars) {
  return Math.round((Number(dollars) || 0) * 100);
}
