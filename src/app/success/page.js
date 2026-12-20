"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import axios from "axios";
import { CheckCircle2, Clock, XCircle } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatCents } from "@/lib/format";
import LoadingSpinner from "@/components/LoadingSpinner";

function SuccessContent() {
  const sessionId = useSearchParams().get("session_id");
  const { clearCart, hydrated } = useCart();
  const [state, setState] = useState({ status: sessionId ? "loading" : "missing" });
  const cleared = useRef(false);

  // Ask the server what Stripe says about this session. The page only
  // *displays* the result; the webhook is what actually confirms the order.
  useEffect(() => {
    if (!sessionId) return;
    let cancelled = false;
    axios
      .get("/api/session", { params: { session_id: sessionId } })
      .then(({ data }) => {
        if (!cancelled) setState({ status: "loaded", ...data });
      })
      .catch(() => {
        if (!cancelled) setState({ status: "error" });
      });
    return () => {
      cancelled = true;
    };
  }, [sessionId]);

  const paid = state.status === "loaded" && state.paymentStatus === "paid";

  // Empty the cart only once Stripe confirms payment.
  useEffect(() => {
    if (paid && hydrated && !cleared.current) {
      cleared.current = true;
      clearCart();
    }
  }, [paid, hydrated, clearCart]);

  if (state.status === "loading") return <LoadingSpinner label="Confirming your payment" className="py-40" />;

  let icon = <XCircle className="h-14 w-14 text-red-400" aria-hidden="true" />;
  let title = "Order not found";
  let message = "We couldn't find an order for this link. If you were charged, check your email for a Stripe receipt.";

  if (paid) {
    icon = <CheckCircle2 className="h-14 w-14 text-accent" aria-hidden="true" />;
    title = "Payment received";
    message = `Thank you! ${state.email ? `A receipt is on its way to ${state.email}.` : ""} We'll start preparing your order right away.`;
  } else if (state.status === "loaded") {
    icon = <Clock className="h-14 w-14 text-accent" aria-hidden="true" />;
    title = "Payment pending";
    message =
      "Stripe hasn't confirmed your payment yet. Your cart is untouched. If you completed payment, you'll receive a confirmation email once it clears.";
  } else if (state.status === "error") {
    title = "We couldn't verify your payment";
    message =
      "We couldn't reach Stripe to check this order. Your cart has not been cleared. If you were charged, check your email for a receipt.";
  }

  return (
    <div className="container-x flex flex-col items-center py-24 text-center sm:py-32">
      {icon}
      <h1 className="display mt-8 text-6xl sm:text-8xl">{title}</h1>
      <p className="mt-6 max-w-lg text-mute">{message}</p>

      {paid && state.amountTotal != null && (
        <p className="mt-8 border border-line px-6 py-4 text-sm">
          <span className="text-mute">Total paid </span>
          <span className="font-bold text-accent">{formatCents(state.amountTotal)}</span>
        </p>
      )}

      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Link href="/shop" className="btn-accent">
          Continue shopping
        </Link>
        {!paid && (
          <Link href="/cart" className="btn-outline">
            Back to cart
          </Link>
        )}
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={<LoadingSpinner label="Loading" className="py-40" />}>
      <SuccessContent />
    </Suspense>
  );
}
