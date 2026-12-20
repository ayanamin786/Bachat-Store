import Link from "next/link";
import { ArrowRight, ArrowDown } from "lucide-react";
import ProductImage from "@/components/ProductImage";

export default function Hero({ products = [], loading = false }) {
  const [primary, secondary] = products;

  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="container-x grid gap-12 py-14 sm:py-20 lg:grid-cols-12 lg:gap-8 lg:py-24">
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <p className="eyebrow">Winter Collection 2026</p>
            <h1 className="display mt-6 text-[clamp(3.25rem,10.5vw,9.5rem)]">
              Style that
              <br />
              speaks.
              <br />
              <span className="text-accent">Quality that</span>
              <br />
              <span className="text-accent">lasts.</span>
            </h1>
          </div>

          <div className="mt-12 flex flex-col gap-8 sm:flex-row sm:items-center">
            <Link href="/shop" className="btn-accent group px-10 py-5 text-base">
              Shop now
              <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1.5" />
            </Link>
            <a
              href="#categories"
              className="group inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-white transition-colors hover:text-accent"
            >
              Explore categories
              <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-1" />
            </a>
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <div className="relative grid grid-cols-5 grid-rows-6 gap-3 sm:gap-4">
            <div className="relative col-span-3 row-span-6 aspect-[3/5] overflow-hidden bg-paper">
              {primary ? (
                <ProductImage
                  src={primary.image}
                  alt={primary.title}
                  priority
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="p-6 transition-transform duration-700 hover:scale-110"
                />
              ) : (
                loading && <div className="skeleton absolute inset-0" aria-hidden="true" />
              )}
            </div>
            <div className="relative col-span-2 row-span-3 overflow-hidden bg-accent">
              {secondary ? (
                <ProductImage
                  src={secondary.image}
                  alt={secondary.title}
                  sizes="(min-width: 1024px) 15vw, 30vw"
                  className="p-4 transition-transform duration-700 hover:scale-110"
                />
              ) : (
                loading && <div className="skeleton absolute inset-0" aria-hidden="true" />
              )}
            </div>
            <div className="col-span-2 row-span-3 flex flex-col justify-between border border-line p-4">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-mute">
                Free shipping
              </span>
              <span className="display text-3xl leading-none sm:text-4xl">
                Over
                <br />
                <span className="text-accent">$100</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
