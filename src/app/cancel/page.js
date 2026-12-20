import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = { title: "Checkout cancelled" };

export default function CancelPage() {
  return (
    <div className="container-x flex flex-col items-center py-24 text-center sm:py-32">
      <p className="eyebrow">No charge made</p>
      <h1 className="display mt-6 text-6xl sm:text-8xl">Checkout cancelled</h1>
      <p className="mt-6 max-w-lg text-mute">
        You left the payment page before completing your order. Nothing was charged and your cart is exactly as you left it.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Link href="/checkout" className="btn-accent">
          Return to checkout
        </Link>
        <Link href="/cart" className="btn-outline">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Review cart
        </Link>
      </div>
    </div>
  );
}
