"use client";

import Link from "next/link";
import { Heart, Plus } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { formatPrice } from "@/lib/format";
import { getCategoryLabel } from "@/lib/categories";
import ProductImage from "@/components/ProductImage";
import Rating from "@/components/Rating";

export default function ProductCard({ product, tone = "dark", rank }) {
  const { addItem } = useCart();
  const { isInWishlist, toggleItem } = useWishlist();
  const light = tone === "light";
  const wished = isInWishlist(product.id);

  return (
    <article className="group flex h-full flex-col">
      <div className="relative">
        <Link
          href={`/product/${product.id}`}
          aria-label={`View ${product.title}`}
          className="relative block aspect-[4/5] overflow-hidden bg-paper"
        >
          <ProductImage
            src={product.image}
            alt={product.title}
            className="p-8 transition-transform duration-700 ease-out group-hover:scale-110"
          />
        </Link>

        <span className="pointer-events-none absolute left-0 top-0 bg-ink px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-white">
          {getCategoryLabel(product.category)}
        </span>

        {rank && (
          <span
            aria-hidden="true"
            className="display pointer-events-none absolute bottom-2 left-3 text-6xl text-ink/90"
          >
            {String(rank).padStart(2, "0")}
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleItem(product)}
          aria-pressed={wished}
          aria-label={wished ? `Remove ${product.title} from wishlist` : `Add ${product.title} to wishlist`}
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center bg-white text-ink transition-all duration-200 hover:bg-accent"
        >
          <Heart
            className={`h-5 w-5 transition-transform duration-200 ${wished ? "scale-110 fill-ink" : ""}`}
          />
        </button>
      </div>

      <div className="mt-4 flex flex-1 flex-col gap-2">
        <Link
          href={`/product/${product.id}`}
          className={`line-clamp-2 text-sm font-semibold leading-snug transition-colors ${
            light ? "text-ink hover:text-ink/60" : "text-white hover:text-accent"
          }`}
        >
          {product.title}
        </Link>
        <Rating rate={product.rating?.rate} count={product.rating?.count} tone={tone} />
        <p className={`mt-auto pt-1 text-lg font-bold ${light ? "text-ink" : "text-white"}`}>
          {formatPrice(product.price)}
        </p>
      </div>

      <button
        type="button"
        onClick={() => addItem(product)}
        className={`mt-4 flex items-center justify-center gap-2 border px-4 py-3 text-xs font-bold uppercase tracking-widest transition-colors duration-200 ${
          light
            ? "border-ink text-ink hover:bg-ink hover:text-white"
            : "border-line text-white hover:border-accent hover:bg-accent hover:text-ink"
        }`}
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
        Add to cart
      </button>
    </article>
  );
}
