"use client";

import { FormEvent, useState } from "react";
import { useCart } from "../../components/CartContext";
import { products } from "../../lib/products";

export default function CheckoutPage() {
  const { items, clear } = useCart();
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [orderId, setOrderId] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    const form = new FormData(e.currentTarget);
    const payload = {
      customer: {
        name: String(form.get("name") || ""),
        email: String(form.get("email") || ""),
        address: String(form.get("address") || ""),
      },
      items: items,
    };
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Checkout failed");
      const data = await res.json();
      setOrderId(data.orderId);
      clear();
      setStatus("success");
    } catch (err) {
      setStatus("error");
    }
  }

  const totalCents = items.reduce((sum, it) => {
    const p = products.find((p) => p.id === it.productId);
    return sum + (p ? p.priceCents * it.quantity : 0);
  }, 0);

  if (status === "success" && orderId) {
    return (
      <div className="checkout-result">
        <h1>Thank you!</h1>
        <p>Your order <strong>{orderId}</strong> has been placed.</p>
      </div>
    );
  }

  return (
    <div className="checkout">
      <h1 className="section-title">Checkout</h1>
      <form className="checkout-form" onSubmit={onSubmit}>
        <label>
          Name
          <input name="name" required />
        </label>
        <label>
          Email
          <input type="email" name="email" required />
        </label>
        <label>
          Address
          <textarea name="address" rows={3} required />
        </label>
        <div className="summary-row">
          <span>Total</span>
          <span>${(totalCents / 100).toFixed(2)}</span>
        </div>
        <button className="btn primary" disabled={status === "submitting"}>
          {status === "submitting" ? "Placing order..." : "Place order"}
        </button>
        {status === "error" && <p className="error">Something went wrong. Please try again.</p>}
      </form>
    </div>
  );
}
