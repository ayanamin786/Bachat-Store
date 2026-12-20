import Link from "next/link";
import { CATEGORIES } from "@/lib/categories";

export default function Footer() {
  return (
    <footer className="overflow-hidden border-t border-line bg-ink">
      <div className="container-x grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="display text-4xl">
            Style that speaks.
            <br />
            <span className="text-accent">Quality that lasts.</span>
          </p>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-mute">
            BOLD. is a fashion and lifestyle label for people who dress with
            intent. Every piece is chosen to be worn hard and kept for years.
          </p>
        </div>

        <div className="md:col-span-2 md:col-start-7">
          <h2 className="eyebrow">Shop</h2>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <Link href="/shop" className="text-white transition-colors hover:text-accent">
                All products
              </Link>
            </li>
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link href={`/category/${c.slug}`} className="text-white transition-colors hover:text-accent">
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className="eyebrow">Your bag</h2>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <Link href="/cart" className="text-white transition-colors hover:text-accent">
                Cart
              </Link>
            </li>
            <li>
              <Link href="/wishlist" className="text-white transition-colors hover:text-accent">
                Wishlist
              </Link>
            </li>
            <li>
              <Link href="/checkout" className="text-white transition-colors hover:text-accent">
                Checkout
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className="eyebrow">Good to know</h2>
          <ul className="mt-5 space-y-3 text-sm text-mute">
            <li>Free shipping over $100</li>
            <li>Guest checkout</li>
            <li>Secure payment via Stripe</li>
          </ul>
        </div>
      </div>

      <div className="container-x border-t border-line py-6 text-xs text-mute">
        <p>&copy; {new Date().getFullYear()} BOLD. All rights reserved. Demo store - product data from FakeStore API.</p>
      </div>

      <p
        aria-hidden="true"
        className="display select-none whitespace-nowrap text-center text-[34vw] leading-[0.75] text-panel"
      >
        BOLD.
      </p>
    </footer>
  );
}
