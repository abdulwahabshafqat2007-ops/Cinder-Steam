"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/utils";
import { generateOrderSlip } from "@/lib/order-slip";

function makeOrderId() {
  const now = new Date();
  const stamp = `${String(now.getMonth() + 1).padStart(2, "0")}${String(
    now.getDate()
  ).padStart(2, "0")}`;
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `CS-${stamp}-${rand}`;
}

export default function OrderPage() {
  const { items, updateQuantity, removeItem, total, clear } = useCart();
  const router = useRouter();
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!name.trim()) {
      setError("Please enter your name so we can call your order.");
      return;
    }
    setLoading(true);
    setError(null);

    const orderId = makeOrderId();
    const orderData = { orderId, name: name.trim(), items, total };

    try {
      // Best-effort log; don't block the slip on this.
      fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      }).catch(() => {});

      generateOrderSlip(orderData);

      sessionStorage.setItem("lastOrder", JSON.stringify(orderData));
      clear();
      router.push("/order/success");
    } catch {
      setError("Couldn't generate your slip. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-24 text-center">
        <h1 className="font-display italic text-3xl mb-4">Your order is empty</h1>
        <p className="text-muted mb-8">Add something from the menu to get started.</p>
        <Link
          href="/menu"
          className="inline-block px-6 py-3 rounded-full bg-brass text-bg font-medium hover:bg-brass-dim transition-colors"
        >
          Browse the menu
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <h1 className="font-display italic text-3xl mb-8">Your order</h1>

      <div className="divide-y divide-bg-raised mb-8">
        {items.map((item) => (
          <div key={item.id} className="flex items-center justify-between py-4">
            <div>
              <p className="font-medium">{item.name}</p>
              <p className="font-mono text-sm text-muted">{formatPrice(item.price)}</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                className="w-7 h-7 rounded-full border border-bg-raised hover:border-brass text-sm"
                aria-label={`Decrease quantity of ${item.name}`}
              >
                −
              </button>
              <span className="font-mono w-4 text-center">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="w-7 h-7 rounded-full border border-bg-raised hover:border-brass text-sm"
                aria-label={`Increase quantity of ${item.name}`}
              >
                +
              </button>
              <button
                onClick={() => removeItem(item.id)}
                className="text-xs text-muted hover:text-rust ml-2"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between mb-8 text-lg">
        <span className="font-display italic">Total</span>
        <span className="font-mono text-brass">{formatPrice(total)}</span>
      </div>

      <div className="mb-6">
        <label htmlFor="name" className="block text-sm text-muted mb-1">
          Name for pickup
        </label>
        <input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Jordan"
          className="w-full bg-bg-alt border border-bg-raised rounded-lg px-4 py-2 focus:border-brass outline-none"
        />
      </div>

      {error && <p className="text-rust text-sm mb-4">{error}</p>}

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="w-full py-3 rounded-full bg-brass text-bg font-medium hover:bg-brass-dim transition-colors disabled:opacity-50"
      >
        {loading ? "Generating slip…" : "Submit order & get slip"}
      </button>
      <p className="text-xs text-muted text-center mt-3">
        Pay in store at pickup — this generates your order slip as a PDF.
      </p>
    </div>
  );
}