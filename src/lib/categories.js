// FakeStore API category names mapped to friendly labels and URL slugs.

export const CATEGORIES = [
  {
    slug: "mens-clothing",
    apiName: "men's clothing",
    label: "Men",
    blurb: "Layers, tees and outerwear built to last.",
  },
  {
    slug: "womens-clothing",
    apiName: "women's clothing",
    label: "Women",
    blurb: "Sharp silhouettes and everyday essentials.",
  },
  {
    slug: "jewelery",
    apiName: "jewelery",
    label: "Jewelry",
    blurb: "Statement pieces with serious weight.",
  },
  {
    slug: "electronics",
    apiName: "electronics",
    label: "Electronics",
    blurb: "Performance gear for the daily carry.",
  },
];

export function getCategoryBySlug(slug) {
  return CATEGORIES.find((c) => c.slug === slug) || null;
}

export function getCategoryByApiName(apiName) {
  return CATEGORIES.find((c) => c.apiName === apiName) || null;
}

export function getCategoryLabel(apiName) {
  return getCategoryByApiName(apiName)?.label || apiName;
}
