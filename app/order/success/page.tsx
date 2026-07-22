"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { generateOrderSlip } from "@/lib/order-slip";
import { formatPrice } from "@/lib/utils";
import type { CartItem } from "@/lib/cart-context";

type LastOrder = {
  orderId: string;
  name: string;
  items: CartItem[];
  total: number;
};

export default function OrderSuccessPage() {
  const [order, setOrder] = useState<LastOrder | null>(null);

  useEffect(() => {
    const raw = sessionStorage.getItem("lastOrder");
    if (raw) setOrder(JSON.parse(raw));
  }, []);

  return (
    <div className="max-w-xl mx-auto px-6 py-24 text-center">
      <h1 className="font-display italic text-4xl mb-4">Order confirmed</h1>

      {order ? (
        <>
          <p className="text-muted mb-2">
            Order <span className="font-mono text-brass">{order.orderId}</span> for{" "}
            {order.name}
          </p>
          <p className="text-muted mb-8">
            Total: <span className="font-mono text-brass">{formatPrice(order.total)}</span> —
            pay in store at pickup.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => generateOrderSlip(order)}
              className="px-6 py-3 rounded-full bg-brass text-bg font-medium hover:bg-brass-dim transition-colors"
            >
              Download slip again
            </button>
            <Link
              href="/"
              className="px-6 py-3 rounded-full border border-brass text-brass hover:bg-brass hover:text-bg transition-colors"
            >
              Back to home
            </Link>
          </div>
        </>
      ) : (
        <>
          <p className="text-muted mb-8">
            We&rsquo;ll have it ready at pickup. Show your slip at the counter.
          </p>
          <Link
            href="/"
            className="inline-block px-6 py-3 rounded-full border border-brass text-brass hover:bg-brass hover:text-bg transition-colors"
          >
            Back to home
          </Link>
        </>
      )}
    </div>
  );
}