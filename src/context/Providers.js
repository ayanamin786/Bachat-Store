"use client";

import { Toaster } from "react-hot-toast";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";

export default function Providers({ children }) {
  return (
    <CartProvider>
      <WishlistProvider>
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            duration: 2500,
            style: {
              background: "#111111",
              color: "#FFFFFF",
              border: "1px solid #292929",
              borderRadius: "0",
              fontSize: "14px",
            },
            success: { iconTheme: { primary: "#FFD400", secondary: "#080808" } },
          }}
        />
      </WishlistProvider>
    </CartProvider>
  );
}
