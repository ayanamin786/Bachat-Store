import { notFound } from "next/navigation";
import ProductDetail from "@/components/ProductDetail";

export const metadata = { title: "Product" };

export default async function ProductPage({ params }) {
  const { id } = await params;

  // Reject anything that isn't a positive whole number before fetching.
  if (!/^\d+$/.test(id) || Number(id) <= 0) notFound();

  return <ProductDetail id={Number(id)} />;
}
