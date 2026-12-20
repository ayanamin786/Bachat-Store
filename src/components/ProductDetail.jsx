"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Heart, PackageX, ShieldCheck, ShoppingBag, Truck, WifiOff } from "lucide-react";
import useProducts from "@/hooks/useProducts";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { formatPrice } from "@/lib/format";
import { getCategoryByApiName, getCategoryLabel } from "@/lib/categories";
import { getRelatedProducts } from "@/lib/products";
import ProductImage from "@/components/ProductImage";
import Rating from "@/components/Rating";
import QuantityStepper from "@/components/QuantityStepper";
import ProductGrid from "@/components/ProductGrid";
import LoadingSpinner from "@/components/LoadingSpinner";
import EmptyState from "@/components/EmptyState";

export default function ProductDetail({ id }) {
  const { products, loading, error, reload } = useProducts();
  const { addItem } = useCart();
  const { isInWishlist, toggleItem } = useWishlist();
  const [quantity, setQuantity] = useState(1);

  if (loading) return <LoadingSpinner label="Loading product" className="py-40" />;

  if (error) {
    return (
      <EmptyState
        icon={WifiOff}
        title="Couldn't load product"
        message={error}
        actionLabel="Try again"
        onAction={reload}
      />
    );
  }

  const product = products.find((p) => p.id === Number(id));

  // Invalid or unknown product id.
  if (!product) {
    return (
      <EmptyState
        icon={PackageX}
        title="Product not found"
        message="This product doesn't exist or is no longer available."
        actionLabel="Back to shop"
        actionHref="/shop"
      />
    );
  }

  const category = getCategoryByApiName(product.category);
  const related = getRelatedProducts(products, product, 4);
  const wished = isInWishlist(product.id);

  return (
    <div>
      <div className="container-x py-8 sm:py-12">
        <Link
          href={category ? `/category/${category.slug}` : "/shop"}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-mute transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" />
          {category ? category.label : "Shop"}
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-square overflow-hidden bg-paper">
            <ProductImage
              src={product.image}
              alt={product.title}
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="p-10 sm:p-16"
            />
          </div>

          <div className="flex flex-col">
            <p className="eyebrow">{getCategoryLabel(product.category)}</p>
            <h1 className="display mt-4 text-4xl sm:text-5xl xl:text-6xl">{product.title}</h1>

            <div className="mt-5">
              <Rating rate={product.rating?.rate} count={product.rating?.count} size="lg" />
            </div>

            <p className="display mt-6 text-5xl text-accent">{formatPrice(product.price)}</p>

            <p className="mt-6 max-w-xl text-sm leading-relaxed text-mute sm:text-base">
              {product.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <QuantityStepper value={quantity} onChange={setQuantity} />
              <button
                type="button"
                onClick={() => addItem(product, quantity)}
                className="btn-accent flex-1 sm:flex-none sm:px-12"
              >
                <ShoppingBag className="h-5 w-5" aria-hidden="true" />
                Add to cart
              </button>
              <button
                type="button"
                onClick={() => toggleItem(product)}
                aria-pressed={wished}
                aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
                className={`flex h-[3.25rem] w-[3.25rem] items-center justify-center border transition-colors ${
                  wished
                    ? "border-accent bg-accent text-ink"
                    : "border-line hover:border-accent hover:text-accent"
                }`}
              >
                <Heart className={`h-5 w-5 ${wished ? "fill-ink" : ""}`} />
              </button>
            </div>

            <ul className="mt-10 space-y-4 border-t border-line pt-8 text-sm text-mute">
              <li className="flex items-center gap-3">
                <Truck className="h-5 w-5 text-accent" aria-hidden="true" />
                Free shipping on orders over $100
              </li>
              <li className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-accent" aria-hidden="true" />
                Secure checkout powered by Stripe
              </li>
            </ul>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-12 border-t border-line bg-panel py-20 sm:py-24">
          <div className="container-x">
            <p className="eyebrow">You may also like</p>
            <h2 className="display mt-4 text-5xl sm:text-6xl">Related products</h2>
            <div className="mt-12">
              <ProductGrid products={related} skeletonCount={4} />
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
