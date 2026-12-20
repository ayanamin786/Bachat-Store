"use client";

import Link from "next/link";
import { ArrowRight, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import CartItem from "@/components/CartItem";
import CheckoutSummary from "@/components/CheckoutSummary";
import EmptyState from "@/components/EmptyState";
import LoadingSpinner from "@/components/LoadingSpinner";

export default function CartPage() {
  const { items, hydrated, itemCount, clearCart } = useCart();

  if (!hydrated) return <LoadingSpinner label="Loading cart" className="py-40" />;

  if (items.length === 0) {
    return (
      <EmptyState
        icon={ShoppingBag}
        title="Your cart is empty"
        message="Looks like you haven't added anything yet. Let's fix that."
        actionLabel="Start shopping"
        actionHref="/shop"
      />
    );
  }

  return (
    <div className="container-x py-12 sm:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="display text-6xl sm:text-8xl">
          Your cart <span className="text-accent">({itemCount})</span>
        </h1>
        <button
          type="button"
          onClick={clearCart}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-mute transition-colors hover:text-accent"
        >
          <Trash2 className="h-4 w-4" aria-hidden="true" />
          Clear cart
        </button>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-14">
        <ul className="border-t border-line lg:col-span-7 xl:col-span-8">
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </ul>

        <div className="lg:col-span-5 xl:col-span-4">
          <div className="lg:sticky lg:top-28">
            <CheckoutSummary items={items} showItems={false}>
              <Link href="/checkout" className="btn-accent group w-full">
                Proceed to checkout
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/shop"
                className="mt-4 block text-center text-xs font-bold uppercase tracking-widest text-mute transition-colors hover:text-white"
              >
                Continue shopping
              </Link>
            </CheckoutSummary>
          </div>
        </div>
      </div>
    </div>
  );
}
