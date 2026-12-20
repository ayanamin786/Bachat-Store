import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ProductGrid from "@/components/ProductGrid";
import ProductCard from "@/components/ProductCard";
import ProductSkeleton from "@/components/ProductSkeleton";

const SECTION_STYLES = {
  dark: "bg-ink text-white border-b border-line",
  panel: "bg-panel text-white border-b border-line",
  light: "bg-paper text-ink",
};

// One component, three layouts, so the homepage doesn't repeat itself:
//   grid   - standard product grid
//   scroll - horizontal swipe row
//   ranked - numbered best-seller grid
export default function FeaturedProducts({
  eyebrow,
  title,
  products = [],
  loading = false,
  variant = "grid",
  tone = "dark",
  href = "/shop",
  linkLabel = "Shop all",
}) {
  const light = tone === "light";

  return (
    <section className={`py-20 sm:py-28 ${SECTION_STYLES[tone]}`}>
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className={`eyebrow ${light ? "!text-ink/60" : ""}`}>{eyebrow}</p>
            <h2 className="display mt-4 text-6xl sm:text-7xl lg:text-8xl">{title}</h2>
          </div>
          <Link
            href={href}
            className={`group inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest ${light ? "hover:text-ink/60" : "hover:text-accent"}`}
          >
            {linkLabel}
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-14">
          {variant === "scroll" ? (
            <ul className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
              {loading
                ? Array.from({ length: 5 }).map((_, i) => (
                    <li key={i} className="w-[68%] shrink-0 sm:w-[38%] lg:w-[23%]">
                      <ProductSkeleton />
                    </li>
                  ))
                : products.map((product) => (
                    <li key={product.id} className="w-[68%] shrink-0 snap-start sm:w-[38%] lg:w-[23%]">
                      <ProductCard product={product} tone={tone} />
                    </li>
                  ))}
            </ul>
          ) : (
            <ProductGrid
              products={products}
              loading={loading}
              tone={tone}
              skeletonCount={4}
              ranked={variant === "ranked"}
            />
          )}
        </div>
      </div>
    </section>
  );
}
