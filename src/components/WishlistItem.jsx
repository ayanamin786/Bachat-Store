"use client";

import Link from "next/link";
import toast from "react-hot-toast";
import { ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { formatPrice } from "@/lib/format";
import { getCategoryLabel } from "@/lib/categories";
import ProductImage from "@/components/ProductImage";
import Rating from "@/components/Rating";

export default function WishlistItem({ item }) {
  const { addItem } = useCart();
  const { removeItem } = useWishlist();

  function moveToCart() {
    addItem(item);
    removeItem(item.id);
    toast.success("Moved to cart");
  }

  return (
    <li className="flex gap-4 border-b border-line py-6 sm:gap-6">
      <Link
        href={`/product/${item.id}`}
        className="relative h-28 w-28 shrink-0 bg-paper sm:h-36 sm:w-36"
        aria-label={`View ${item.title}`}
      >
        <ProductImage src={item.image} alt="" sizes="144px" className="p-3" />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent">
          {getCategoryLabel(item.category)}
        </p>
        <Link
          href={`/product/${item.id}`}
          className="mt-1 line-clamp-2 text-sm font-semibold leading-snug hover:text-accent"
        >
          {item.title}
        </Link>
        <div className="mt-2">
          <Rating rate={item.rating?.rate} count={item.rating?.count} />
        </div>
        <p className="mt-2 text-lg font-bold">{formatPrice(item.price)}</p>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-4">
          <button
            type="button"
            onClick={moveToCart}
            className="inline-flex items-center gap-2 bg-accent px-5 py-3 text-xs font-bold uppercase tracking-widest text-ink transition-colors hover:bg-white"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            Move to cart
          </button>
          <button
            type="button"
            onClick={() => removeItem(item.id)}
            aria-label={`Remove ${item.title} from wishlist`}
            className="inline-flex items-center gap-2 px-3 py-3 text-xs font-bold uppercase tracking-widest text-mute transition-colors hover:text-white"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            Remove
          </button>
        </div>
      </div>
    </li>
  );
}
