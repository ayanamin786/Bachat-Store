import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function PromoBanner() {
  return (
    <section className="overflow-hidden bg-accent text-ink">
      <div className="container-x grid items-center gap-10 py-20 sm:py-28 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="text-xs font-bold uppercase tracking-[0.25em]">Limited-time delivery offer</p>
          <h2 className="display mt-4 text-[clamp(3.5rem,11vw,10rem)]">
            Free shipping
            <br />
            on orders <span className="text-outline">$100+</span>
          </h2>
        </div>
        <div className="lg:col-span-4 lg:justify-self-end">
          <p className="max-w-xs text-base font-medium leading-relaxed">
            Fill your bag past $100 and the delivery charge disappears at checkout. No codes, no catch.
          </p>
          <Link href="/shop" className="btn-dark group mt-8">
            Start shopping
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
