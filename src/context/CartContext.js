"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { toSnapshot } from "@/lib/products";
import { toCents } from "@/lib/format";
import { MAX_QUANTITY_PER_ITEM } from "@/lib/shipping";

const STORAGE_KEY = "bold-cart";
const CartContext = createContext(null);

// Defensive read: ignore anything in localStorage that doesn't look like a cart line.
function readStoredCart() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item) =>
          Number.isInteger(item?.id) &&
          typeof item?.title === "string" &&
          Number.isFinite(item?.price) &&
          Number.isInteger(item?.quantity) &&
          item.quantity > 0
      )
      .map((item) => ({
        ...toSnapshot(item),
        quantity: Math.min(item.quantity, MAX_QUANTITY_PER_ITEM),
      }));
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [hydrated, setHydrated] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // Load the guest cart from the browser once on mount.
  useEffect(() => {
    setItems(readStoredCart());
    setHydrated(true);
  }, []);

  // Save on every change (only after the first load, so we never wipe it).
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage full or blocked - the cart still works for this visit.
    }
  }, [items, hydrated]);

  const addItem = useCallback(
    (product, quantity = 1) => {
      const existing = items.find((i) => i.id === Number(product.id));
      const currentQty = existing ? existing.quantity : 0;

      if (currentQty >= MAX_QUANTITY_PER_ITEM) {
        toast.error(`Maximum ${MAX_QUANTITY_PER_ITEM} per product.`);
        return;
      }
      const nextQty = Math.min(currentQty + quantity, MAX_QUANTITY_PER_ITEM);

      setItems((prev) => {
        const found = prev.find((i) => i.id === Number(product.id));
        if (found) {
          return prev.map((i) =>
            i.id === found.id ? { ...i, quantity: nextQty } : i
          );
        }
        return [...prev, { ...toSnapshot(product), quantity: nextQty }];
      });
      toast.success("Added to cart");
    },
    [items]
  );

  const updateQuantity = useCallback((id, quantity) => {
    setItems((prev) =>
      quantity <= 0
        ? prev.filter((i) => i.id !== id)
        : prev.map((i) =>
            i.id === id
              ? { ...i, quantity: Math.min(quantity, MAX_QUANTITY_PER_ITEM) }
              : i
          )
    );
  }, []);

  const removeItem = useCallback((id) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);
  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const value = useMemo(() => {
    const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
    const subtotalCents = items.reduce(
      (sum, i) => sum + toCents(i.price) * i.quantity,
      0
    );
    return {
      items,
      hydrated,
      itemCount,
      subtotalCents,
      isOpen,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      openCart,
      closeCart,
    };
  }, [items, hydrated, isOpen, addItem, updateQuantity, removeItem, clearCart, openCart, closeCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside <CartProvider>.");
  return context;
}
