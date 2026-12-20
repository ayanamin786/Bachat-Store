import { Suspense } from "react";
import ShopBrowser from "@/components/ShopBrowser";
import LoadingSpinner from "@/components/LoadingSpinner";

export const metadata = {
  title: "Shop All",
  description: "Browse the full BOLD. collection of clothing, jewelry and electronics.",
};

export default function ShopPage() {
  return (
    // useSearchParams() inside ShopBrowser requires a Suspense boundary.
    <Suspense fallback={<LoadingSpinner label="Loading shop" className="py-40" />}>
      <ShopBrowser
        eyebrow="The full collection"
        title="Shop all"
        description="Search, filter and sort everything we carry."
      />
    </Suspense>
  );
}
