"use client";

import { useCallback, useEffect, useState } from "react";
import { getProducts } from "@/lib/api";

// Module-level cache: the catalogue is fetched once per page load and shared
// by every component that calls useProducts().
let cachedProducts = null;
let inflight = null;

function loadProducts() {
  if (cachedProducts) return Promise.resolve(cachedProducts);
  if (!inflight) {
    inflight = getProducts()
      .then((data) => {
        cachedProducts = data;
        return data;
      })
      .finally(() => {
        inflight = null;
      });
  }
  return inflight;
}

export default function useProducts() {
  const [products, setProducts] = useState(cachedProducts || []);
  const [loading, setLoading] = useState(!cachedProducts);
  const [error, setError] = useState(null);

  const fetchProducts = useCallback(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    loadProducts()
      .then((data) => {
        if (!cancelled) setProducts(data);
      })
      .catch(() => {
        if (!cancelled)
          setError("We couldn't load products. Check your connection and try again.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => fetchProducts(), [fetchProducts]);

  return { products, loading, error, reload: fetchProducts };
}
