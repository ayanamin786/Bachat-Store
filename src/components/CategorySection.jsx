import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CATEGORIES } from "@/lib/categories";
import ProductImage from "@/components/ProductImage";

// Tile backgrounds alternate so the row doesn't feel repetitive.
const TILE_BACKGROUNDS = ["bg-paper", "bg-accent", "bg-accent", "bg-paper"];

export default function CategorySection({ products = [], loading = false }) {
  return (
    <section id="categories" className="border-b border-line py-20 sm:py-28">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Browse</p>
            <h2 className="display mt-4 text-6xl sm:text-7xl lg:text-8xl">Shop by category</h2>
          </div>
          <Link
            href="/shop"
            className="group inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:text-accent"
          >
            View everything
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category, index) => {
            const sample = products.find((p) => p.category === category.apiName);
            return (
              <li key={category.slug} className={index % 2 === 1 ? "lg:mt-12" : ""}>
                <Link
                  href={`/category/${category.slug}`}
                  className={`group relative block aspect-[3/4] overflow-hidden ${TILE_BACKGROUNDS[index]}`}
                >
                  {sample ? (
                    <ProductImage
                      src={sample.image}
                      alt=""
                      className="p-10 transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                  ) : (
                    loading && <div className="skeleton absolute inset-0" aria-hidden="true" />
                  )}
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-ink">
                    <div>
                      <span className="display block text-5xl">{category.label}</span>
                      <span className="mt-1 block max-w-[14rem] text-xs font-medium text-ink/70">
                        {category.blurb}
                      </span>
                    </div>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-ink text-white transition-colors group-hover:bg-white group-hover:text-ink">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
