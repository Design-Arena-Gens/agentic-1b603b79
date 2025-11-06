"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

export interface CartItem {
  productId: string;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  addItem: (productId: string, quantity: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function readFromLocalStorage(): CartItem[] {
  try {
    const raw = localStorage.getItem("cart:v1");
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

function writeToLocalStorage(items: CartItem[]) {
  try {
    localStorage.setItem("cart:v1", JSON.stringify(items));
  } catch {
    // ignore
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    setItems(readFromLocalStorage());
  }, []);

  useEffect(() => {
    writeToLocalStorage(items);
  }, [items]);

  const value = useMemo<CartContextValue>(() => ({
    items,
    addItem: (productId, quantity) => {
      setItems((prev) => {
        const existing = prev.find((it) => it.productId === productId);
        if (existing) {
          return prev.map((it) => (it.productId === productId ? { ...it, quantity: it.quantity + quantity } : it));
        }
        return [...prev, { productId, quantity }];
      });
    },
    updateQuantity: (productId, quantity) => {
      setItems((prev) => prev.map((it) => (it.productId === productId ? { ...it, quantity: Math.max(1, quantity) } : it)));
    },
    removeItem: (productId) => {
      setItems((prev) => prev.filter((it) => it.productId !== productId));
    },
    clear: () => setItems([]),
  }), [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
