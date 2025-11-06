"use client";

import { useCart } from "./CartContext";

export function AddToCartButton({ productId }: { productId: string }) {
  const { addItem } = useCart();
  return (
    <button className="btn primary" onClick={() => addItem(productId, 1)}>
      Add to cart
    </button>
  );
}
