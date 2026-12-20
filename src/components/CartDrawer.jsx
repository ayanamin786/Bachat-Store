"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatCents } from "@/lib/format";
import CartItem from "@/components/CartItem";

export default function CartDrawer() {
  const { items, isOpen, closeCart, subtotalCents, itemCount } = useCart();
  const pathname = usePathname();

  // Close when navigating to another page.
  useEffect(() => {
    closeCart();
  }, [pathname, closeCart]);

  // Escape closes, and the page behind does not scroll while open.
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && closeCart();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, closeCart]);

  return (
    <div
      className={`fixed inset-0 z-[60] ${isOpen ? "visible" : "invisible delay-300"}`}
      aria-hidden={!isOpen}
    >
      <div
        onClick={closeCart}
        className={`absolute inset-0 bg-black/70 transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0"}`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-line bg-ink transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <h2 className="display text-3xl">
            Your cart <span className="text-accent">({itemCount})</span>
          </h2>
          <button type="button" onClick={closeCart} aria-label="Close cart" className="p-1 hover:text-accent">
            <X className="h-6 w-6" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 text-center">
            <ShoppingBag className="h-12 w-12 text-line" aria-hidden="true" />
            <p className="text-sm text-mute">Your cart is empty.</p>
            <Link href="/shop" onClick={closeCart} className="btn-accent">
              Start shopping
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto px-6">
              {items.map((item) => (
                <CartItem key={item.id} item={item} compact onNavigate={closeCart} />
              ))}
            </ul>
            <div className="border-t border-line px-6 py-6">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-mute">Subtotal</span>
                <span className="display text-3xl">{formatCents(subtotalCents)}</span>
              </div>
              <p className="mt-1 text-xs text-mute">Shipping calculated at checkout.</p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <Link href="/cart" onClick={closeCart} className="btn-outline px-4">
                  View cart
                </Link>
                <Link href="/checkout" onClick={closeCart} className="btn-accent px-4">
                  Checkout
                </Link>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
