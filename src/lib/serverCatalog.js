import { getProducts } from "@/lib/api";

// SERVER-ONLY. Fetches the real catalogue from FakeStore so the checkout route
// never has to trust prices sent by the browser.
export async function getCatalogById() {
  const products = await getProducts({
    timeout: 8000,
    headers: {
      Accept: "application/json",
      "User-Agent": "bold-commerce/1.0 (server)",
    },
  });
  const byId = new Map();
  for (const product of products) {
    byId.set(Number(product.id), product);
  }
  return byId;
}
