"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "../../components/CartContext";
import { products } from "../../lib/products";

export default function CartPage() {
  const { items, updateQuantity, removeItem } = useCart();
  const enriched = items.map((it) => ({
    ...it,
    product: products.find((p) => p.id === it.productId)!
  }));
  const subtotalCents = enriched.reduce((sum, it) => sum + it.product.priceCents * it.quantity, 0);

  return (
    <div>
      <h1 className="section-title">Your Cart</h1>
      {enriched.length === 0 ? (
        <p>Your cart is empty. <Link href="/">Browse products</Link></p>
      ) : (
        <div className="cart">
          {enriched.map((it) => (
            <div className="cart-item" key={it.productId}>
              <Image src={it.product.image} alt={it.product.name} width={96} height={96} className="cart-thumb" />
              <div className="cart-info">
                <div className="cart-title">{it.product.name}</div>
                <div className="cart-price">${(it.product.priceCents / 100).toFixed(2)}</div>
                <div className="cart-controls">
                  <label>
                    Qty:
                    <input
                      type="number"
                      min={1}
                      value={it.quantity}
                      onChange={(e) => updateQuantity(it.productId, Number(e.target.value))}
                    />
                  </label>
                  <button className="btn secondary" onClick={() => removeItem(it.productId)}>Remove</button>
                </div>
              </div>
            </div>
          ))}
          <div className="cart-summary">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${(subtotalCents / 100).toFixed(2)}</span>
            </div>
            <Link className="btn primary full" href="/checkout">Proceed to Checkout</Link>
          </div>
        </div>
      )}
    </div>
  );
}
