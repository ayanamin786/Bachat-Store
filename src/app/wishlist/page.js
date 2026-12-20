"use client";

import { Heart } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";
import WishlistItem from "@/components/WishlistItem";
import EmptyState from "@/components/EmptyState";
import LoadingSpinner from "@/components/LoadingSpinner";

export default function WishlistPage() {
  const { items, hydrated, count } = useWishlist();

  if (!hydrated) return <LoadingSpinner label="Loading wishlist" className="py-40" />;

  if (items.length === 0) {
    return (
      <EmptyState
        icon={Heart}
        title="Your wishlist is empty"
        message="Tap the heart on any product to save it here for later."
        actionLabel="Discover products"
        actionHref="/shop"
      />
    );
  }

  return (
    <div className="container-x py-12 sm:py-16">
      <h1 className="display text-6xl sm:text-8xl">
        Wishlist <span className="text-accent">({count})</span>
      </h1>
      <ul className="mt-10 border-t border-line">
        {items.map((item) => (
          <WishlistItem key={item.id} item={item} />
        ))}
      </ul>
    </div>
  );
}
