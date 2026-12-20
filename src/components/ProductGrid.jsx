import { SearchX, WifiOff } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import ProductSkeleton from "@/components/ProductSkeleton";
import EmptyState from "@/components/EmptyState";

const GRID_CLASS = "grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3 xl:grid-cols-4";

// Handles loading, error and empty states so every page gets them for free.
export default function ProductGrid({
  products,
  loading = false,
  error = null,
  onRetry,
  tone = "dark",
  skeletonCount = 8,
  ranked = false,
  emptyTitle = "Nothing here yet",
  emptyMessage = "No products match what you're looking for.",
  emptyActionLabel,
  onEmptyAction,
}) {
  if (loading) {
    return (
      <div className={GRID_CLASS} aria-busy="true" aria-label="Loading products">
        {Array.from({ length: skeletonCount }).map((_, i) => (
          <ProductSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <EmptyState
        icon={WifiOff}
        title="Couldn't load products"
        message={error}
        actionLabel="Try again"
        onAction={onRetry}
        tone={tone}
      />
    );
  }

  if (!products || products.length === 0) {
    return (
      <EmptyState
        icon={SearchX}
        title={emptyTitle}
        message={emptyMessage}
        actionLabel={emptyActionLabel}
        onAction={onEmptyAction}
        tone={tone}
      />
    );
  }

  return (
    <div className={GRID_CLASS}>
      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          product={product}
          tone={tone}
          rank={ranked ? index + 1 : undefined}
        />
      ))}
    </div>
  );
}
