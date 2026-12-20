import { Truck } from "lucide-react";
import { formatCents, formatPrice, toCents } from "@/lib/format";
import { FREE_SHIPPING_THRESHOLD_CENTS, getShippingCents } from "@/lib/shipping";
import ProductImage from "@/components/ProductImage";

// Order summary used on the cart page and the checkout page. Pass buttons or
// notes as children and they render at the bottom.
export default function CheckoutSummary({ items, showItems = true, children }) {
  const subtotalCents = items.reduce((sum, i) => sum + toCents(i.price) * i.quantity, 0);
  const shippingCents = getShippingCents(subtotalCents);
  const totalCents = subtotalCents + shippingCents;
  const remainingCents = Math.max(FREE_SHIPPING_THRESHOLD_CENTS - subtotalCents, 0);

  return (
    <aside className="border border-line bg-panel p-6 sm:p-8" aria-label="Order summary">
      <h2 className="display text-4xl">Order summary</h2>

      {showItems && (
        <ul className="mt-6 divide-y divide-line border-y border-line">
          {items.map((item) => (
            <li key={item.id} className="flex items-center gap-4 py-4">
              <div className="relative h-16 w-16 shrink-0 bg-paper">
                <ProductImage src={item.image} alt="" sizes="64px" className="p-2" />
                <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center bg-accent px-1 text-[11px] font-bold text-ink">
                  {item.quantity}
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="line-clamp-2 text-sm font-medium leading-snug">{item.title}</p>
                <p className="mt-0.5 text-xs text-mute">
                  {item.quantity} x {formatPrice(item.price)}
                </p>
              </div>
              <p className="text-sm font-bold">{formatCents(toCents(item.price) * item.quantity)}</p>
            </li>
          ))}
        </ul>
      )}

      <dl className="mt-6 space-y-3 text-sm">
        <div className="flex justify-between">
          <dt className="text-mute">Subtotal</dt>
          <dd className="font-semibold">{formatCents(subtotalCents)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-mute">Shipping</dt>
          <dd className="font-semibold">{shippingCents === 0 ? "Free" : formatCents(shippingCents)}</dd>
        </div>
        <div className="flex items-baseline justify-between border-t border-line pt-4">
          <dt className="text-xs font-bold uppercase tracking-[0.2em]">Total</dt>
          <dd className="display text-4xl text-accent">{formatCents(totalCents)}</dd>
        </div>
      </dl>

      {subtotalCents > 0 && (
        <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-mute">
          <Truck className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          {remainingCents > 0
            ? `Add ${formatCents(remainingCents)} more to unlock free shipping.`
            : "You've unlocked free shipping."}
        </p>
      )}

      {children && <div className="mt-6">{children}</div>}
    </aside>
  );
}
