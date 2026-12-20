"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import useProducts from "@/hooks/useProducts";
import { CATEGORIES } from "@/lib/categories";
import { SORT_OPTIONS, filterProducts, sortProducts } from "@/lib/products";
import ProductGrid from "@/components/ProductGrid";

// Shared by /shop and /category/[name]. Pass `category` (a CATEGORIES entry)
// to lock the page to one category. Search text comes from ?q= on /shop.
export default function ShopBrowser({ category = null, eyebrow, title, description }) {
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("q") || "";
  const { products, loading, error, reload } = useProducts();
  const [query, setQuery] = useState(urlQuery);
  const [sort, setSort] = useState("featured");

  // Keep the box in sync when the navbar search changes the URL.
  useEffect(() => {
    setQuery(urlQuery);
  }, [urlQuery]);

  const visible = useMemo(() => {
    const filtered = filterProducts(products, {
      category: category?.apiName,
      query,
    });
    return sortProducts(filtered, sort);
  }, [products, category, query, sort]);

  const hasQuery = query.trim().length > 0;

  return (
    <div>
      <section className="border-b border-line">
        <div className="container-x py-14 sm:py-20">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="display mt-4 text-[clamp(3.5rem,11vw,9rem)]">{title}</h1>
          {description && <p className="mt-6 max-w-xl text-mute">{description}</p>}
        </div>
      </section>

      <section className="container-x py-10 sm:py-14">
        <div className="flex flex-col gap-6 border-b border-line pb-8 lg:flex-row lg:items-center lg:justify-between">
          <nav aria-label="Categories">
            <ul className="flex flex-wrap gap-2">
              <li>
                <Link
                  href="/shop"
                  aria-current={!category ? "page" : undefined}
                  className={`block border px-4 py-2 text-xs font-bold uppercase tracking-widest transition-colors ${
                    !category
                      ? "border-accent bg-accent text-ink"
                      : "border-line hover:border-white"
                  }`}
                >
                  All
                </Link>
              </li>
              {CATEGORIES.map((c) => {
                const active = category?.slug === c.slug;
                return (
                  <li key={c.slug}>
                    <Link
                      href={`/category/${c.slug}`}
                      aria-current={active ? "page" : undefined}
                      className={`block border px-4 py-2 text-xs font-bold uppercase tracking-widest transition-colors ${
                        active
                          ? "border-accent bg-accent text-ink"
                          : "border-line hover:border-white"
                      }`}
                    >
                      {c.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative">
              <label htmlFor="shop-search" className="sr-only">
                Search products
              </label>
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mute" aria-hidden="true" />
              <input
                id="shop-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products"
                className="w-full border border-line bg-panel py-3 pl-10 pr-4 text-sm text-white placeholder:text-mute focus:border-accent focus:outline-none sm:w-64"
              />
            </div>

            <div className="flex items-center gap-3">
              <label htmlFor="shop-sort" className="text-xs font-bold uppercase tracking-[0.2em] text-mute">
                Sort
              </label>
              <select
                id="shop-sort"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="border border-line bg-panel px-4 py-3 text-sm text-white focus:border-accent focus:outline-none"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {!loading && !error && (
          <p className="mt-6 text-sm text-mute" aria-live="polite">
            {visible.length} {visible.length === 1 ? "product" : "products"}
            {hasQuery && (
              <>
                {" "}for &ldquo;{query.trim()}&rdquo;
              </>
            )}
          </p>
        )}

        <div className="mt-8">
          <ProductGrid
            products={visible}
            loading={loading}
            error={error}
            onRetry={reload}
            skeletonCount={8}
            emptyTitle="No products found"
            emptyMessage={
              hasQuery
                ? `Nothing matched "${query.trim()}". Try a different word or clear your search.`
                : "There are no products in this category right now."
            }
            emptyActionLabel={hasQuery ? "Clear search" : undefined}
            onEmptyAction={hasQuery ? () => setQuery("") : undefined}
          />
        </div>
      </section>
    </div>
  );
}
