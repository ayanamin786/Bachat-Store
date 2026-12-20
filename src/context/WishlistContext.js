"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { toSnapshot } from "@/lib/products";

const STORAGE_KEY = "bold-wishlist";
const WishlistContext = createContext(null);

function readStoredWishlist() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item) =>
          Number.isInteger(item?.id) &&
          typeof item?.title === "string" &&
          Number.isFinite(item?.price)
      )
      .map(toSnapshot);
  } catch {
    return [];
  }
}

export function WishlistProvider({ children }) {
  const [items, setItems] = useState([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setItems(readStoredWishlist());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors - the wishlist still works for this visit.
    }
  }, [items, hydrated]);

  const isInWishlist = useCallback(
    (id) => items.some((i) => i.id === Number(id)),
    [items]
  );

  const addItem = useCallback((product) => {
    setItems((prev) =>
      prev.some((i) => i.id === Number(product.id))
        ? prev
        : [...prev, toSnapshot(product)]
    );
  }, []);

  const removeItem = useCallback((id) => {
    setItems((prev) => prev.filter((i) => i.id !== Number(id)));
  }, []);

  const toggleItem = useCallback(
    (product) => {
      if (items.some((i) => i.id === Number(product.id))) {
        removeItem(product.id);
        toast("Removed from wishlist");
      } else {
        addItem(product);
        toast.success("Saved to wishlist");
      }
    },
    [items, addItem, removeItem]
  );

  const value = useMemo(
    () => ({
      items,
      hydrated,
      count: items.length,
      isInWishlist,
      addItem,
      removeItem,
      toggleItem,
    }),
    [items, hydrated, isInWishlist, addItem, removeItem, toggleItem]
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) throw new Error("useWishlist must be used inside <WishlistProvider>.");
  return context;
}
