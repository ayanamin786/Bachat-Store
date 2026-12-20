"use client";

import Link from "next/link";
import { Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice, toCents, formatCents } from "@/lib/format";
import { getCategoryLabel } from "@/lib/categories";
import ProductImage from "@/components/ProductImage";
import QuantityStepper from "@/components/QuantityStepper";

export default function CartItem({ item, compact = false, onNavigate }) {
  const { updateQuantity, removeItem } = useCart();
  const imageSize = compact ? "h-20 w-20" : "h-28 w-28 sm:h-36 sm:w-36";

  return (
    <li className="flex gap-4 border-b border-line py-6 sm:gap-6">
      <Link
        href={`/product/${item.id}`}
        onClick={onNavigate}
        className={`relative shrink-0 bg-paper ${imageSize}`}
        aria-label={`View ${item.title}`}
      >
        <ProductImage src={item.image} alt="" sizes="144px" className="p-3" />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent">
              {getCategoryLabel(item.category)}
            </p>
            <Link
              href={`/product/${item.id}`}
              onClick={onNavigate}
              className="mt-1 line-clamp-2 text-sm font-semibold leading-snug hover:text-accent"
            >
              {item.title}
            </Link>
            <p className="mt-1 text-sm text-mute">{formatPrice(item.price)} each</p>
          </div>
          <button
            type="button"
            onClick={() => removeItem(item.id)}
            aria-label={`Remove ${item.title} from cart`}
            className="shrink-0 p-1 text-mute transition-colors hover:text-accent"
          >
            <Trash2 className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-auto flex items-center justify-between pt-4">
          <QuantityStepper
            value={item.quantity}
            onChange={(q) => updateQuantity(item.id, q)}
            label={`Quantity for ${item.title}`}
          />
          <p className="text-base font-bold">{formatCents(toCents(item.price) * item.quantity)}</p>
        </div>
      </div>
    </li>
  );
}
