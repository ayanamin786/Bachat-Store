import { Suspense } from "react";
import { notFound } from "next/navigation";
import ShopBrowser from "@/components/ShopBrowser";
import LoadingSpinner from "@/components/LoadingSpinner";
import { getCategoryBySlug } from "@/lib/categories";

export async function generateMetadata({ params }) {
  const { name } = await params;
  const category = getCategoryBySlug(name);
  return { title: category ? category.label : "Category" };
}

export default async function CategoryPage({ params }) {
  const { name } = await params;
  const category = getCategoryBySlug(name);

  // Unknown category slug -> custom 404 page.
  if (!category) notFound();

  return (
    <Suspense fallback={<LoadingSpinner label="Loading category" className="py-40" />}>
      <ShopBrowser
        category={category}
        eyebrow="Category"
        title={category.label}
        description={category.blurb}
      />
    </Suspense>
  );
}
