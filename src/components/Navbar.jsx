"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { CATEGORIES } from "@/lib/categories";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

const LINKS = [
  { href: "/shop", label: "Shop All" },
  ...CATEGORIES.map((c) => ({ href: `/category/${c.slug}`, label: c.label })),
];

function CountBadge({ count }) {
  if (!count) return null;
  return (
    <span
      key={count}
      className="absolute -right-2 -top-2 flex h-5 min-w-5 animate-pop items-center justify-center bg-accent px-1 text-[11px] font-bold text-ink"
    >
      {count}
    </span>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { itemCount, hydrated: cartReady, openCart } = useCart();
  const { count: wishCount, hydrated: wishReady } = useWishlist();
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");

  // Close the mobile menu when the page changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Lock page scroll and allow Escape to close while the mobile menu is open.
  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  function handleSearch(e) {
    e.preventDefault();
    const trimmed = query.trim();
    router.push(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : "/shop");
    setMenuOpen(false);
  }

  function isActive(href) {
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink">
      <nav
        className="container-x flex h-16 items-center justify-between gap-6 lg:h-20"
        aria-label="Main navigation"
      >
        <Link href="/" className="display text-3xl text-white lg:text-4xl" aria-label="BOLD. home">
          BOLD<span className="text-accent">.</span>
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`relative py-2 text-xs font-bold uppercase tracking-[0.2em] transition-colors hover:text-accent after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-accent after:transition-all after:duration-300 ${
                  isActive(link.href)
                    ? "text-accent after:w-full"
                    : "text-white after:w-0 hover:after:w-full"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-5">
          <form onSubmit={handleSearch} role="search" className="hidden items-center border-b border-line focus-within:border-accent md:flex">
            <label htmlFor="nav-search" className="sr-only">
              Search products
            </label>
            <input
              id="nav-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              className="w-28 bg-transparent py-2 text-sm text-white placeholder:text-mute focus:outline-none xl:w-44"
            />
            <button type="submit" aria-label="Submit search" className="p-2 text-white hover:text-accent">
              <Search className="h-5 w-5" />
            </button>
          </form>

          <Link href="/wishlist" aria-label={`Wishlist${wishReady ? `, ${wishCount} items` : ""}`} className="relative text-white transition-colors hover:text-accent">
            <Heart className="h-6 w-6" />
            {wishReady && <CountBadge count={wishCount} />}
          </Link>

          <button
            type="button"
            onClick={openCart}
            aria-label={`Open cart${cartReady ? `, ${itemCount} items` : ""}`}
            className="relative text-white transition-colors hover:text-accent"
          >
            <ShoppingBag className="h-6 w-6" />
            {cartReady && <CountBadge count={itemCount} />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="text-white lg:hidden"
          >
            <Menu className="h-7 w-7" />
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-50 flex animate-fade-up flex-col bg-ink lg:hidden"
        >
          <div className="container-x flex h-16 items-center justify-between border-b border-line">
            <span className="display text-3xl">
              BOLD<span className="text-accent">.</span>
            </span>
            <button type="button" onClick={() => setMenuOpen(false)} aria-label="Close menu">
              <X className="h-7 w-7" />
            </button>
          </div>

          <div className="container-x flex flex-1 flex-col gap-8 overflow-y-auto py-8">
            <form onSubmit={handleSearch} role="search" className="flex items-center border-b border-line focus-within:border-accent">
              <label htmlFor="mobile-search" className="sr-only">
                Search products
              </label>
              <input
                id="mobile-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products"
                className="flex-1 bg-transparent py-3 text-lg text-white placeholder:text-mute focus:outline-none"
              />
              <button type="submit" aria-label="Submit search" className="p-2">
                <Search className="h-6 w-6" />
              </button>
            </form>

            <ul className="flex flex-col">
              {LINKS.map((link) => (
                <li key={link.href} className="border-b border-line">
                  <Link
                    href={link.href}
                    className={`display block py-4 text-5xl ${isActive(link.href) ? "text-accent" : "text-white"}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="border-b border-line">
                <Link href="/wishlist" className="display block py-4 text-5xl">
                  Wishlist{wishReady && wishCount > 0 ? ` (${wishCount})` : ""}
                </Link>
              </li>
              <li className="border-b border-line">
                <Link href="/cart" className="display block py-4 text-5xl">
                  Cart{cartReady && itemCount > 0 ? ` (${itemCount})` : ""}
                </Link>
              </li>
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
