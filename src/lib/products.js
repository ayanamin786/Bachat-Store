// Pure helpers for filtering and sorting product arrays.

export const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating-desc", label: "Top Rated" },
];

export function sortProducts(products, sort) {
  const list = [...products];
  switch (sort) {
    case "price-asc":
      return list.sort((a, b) => a.price - b.price);
    case "price-desc":
      return list.sort((a, b) => b.price - a.price);
    case "rating-desc":
      return list.sort(
        (a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0)
      );
    default:
      return list.sort((a, b) => a.id - b.id);
  }
}

export function filterProducts(products, { category, query } = {}) {
  const q = (query || "").trim().toLowerCase();
  return products.filter((p) => {
    if (category && p.category !== category) return false;
    if (!q) return true;
    return (
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    );
  });
}

export function getRelatedProducts(products, product, limit = 4) {
  return products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, limit);
}

// Minimal product snapshot stored in the cart / wishlist.
export function toSnapshot(product) {
  return {
    id: Number(product.id),
    title: String(product.title),
    price: Number(product.price),
    image: String(product.image),
    category: String(product.category),
    rating: {
      rate: Number(product.rating?.rate) || 0,
      count: Number(product.rating?.count) || 0,
    },
  };
}
