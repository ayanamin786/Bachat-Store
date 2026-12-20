"use client";

import { useMemo } from "react";
import { WifiOff } from "lucide-react";
import useProducts from "@/hooks/useProducts";
import Hero from "@/components/Hero";
import CategorySection from "@/components/CategorySection";
import FeaturedProducts from "@/components/FeaturedProducts";
import PromoBanner from "@/components/PromoBanner";
import Newsletter from "@/components/Newsletter";
import EmptyState from "@/components/EmptyState";

export default function HomePage() {
  const { products, loading, error, reload } = useProducts();

  // Different cuts of the same catalogue for each homepage section.
  const sections = useMemo(() => {
    const byRating = [...products].sort((a, b) => b.rating.rate - a.rating.rate);
    const byReviews = [...products].sort((a, b) => b.rating.count - a.rating.count);
    const byScore = [...products].sort(
      (a, b) =>
        b.rating.rate * Math.log(b.rating.count + 1) -
        a.rating.rate * Math.log(a.rating.count + 1)
    );
    const newest = [...products].sort((a, b) => b.id - a.id);
    return {
      hero: byRating.slice(0, 2),
      featured: byRating.slice(0, 4),
      trending: byReviews.slice(0, 8),
      bestSellers: byScore.slice(0, 4),
      newArrivals: newest.slice(0, 4),
    };
  }, [products]);

  return (
    <>
      <Hero products={sections.hero} loading={loading} />

      {error ? (
        <section className="border-b border-line">
          <EmptyState
            icon={WifiOff}
            title="Couldn't load the collection"
            message={error}
            actionLabel="Try again"
            onAction={reload}
          />
        </section>
      ) : (
        <FeaturedProducts
          eyebrow="Curated"
          title="Featured collection"
          products={sections.featured}
          loading={loading}
          variant="grid"
          tone="dark"
        />
      )}

      <CategorySection products={products} loading={loading} />

      {!error && (
        <>
          <FeaturedProducts
            eyebrow="Right now"
            title="Trending"
            products={sections.trending}
            loading={loading}
            variant="scroll"
            tone="panel"
            linkLabel="See all"
          />
          <FeaturedProducts
            eyebrow="Most loved"
            title="Best sellers"
            products={sections.bestSellers}
            loading={loading}
            variant="ranked"
            tone="light"
          />
        </>
      )}

      <PromoBanner />

      {!error && (
        <FeaturedProducts
          eyebrow="Just landed"
          title="New arrivals"
          products={sections.newArrivals}
          loading={loading}
          variant="grid"
          tone="dark"
        />
      )}

      <Newsletter />
    </>
  );
}
