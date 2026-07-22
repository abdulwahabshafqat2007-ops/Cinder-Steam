"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-context";

export default function CartButton() {
  const { count } = useCart();

  return (
    <Link
      href="/order"
      className="relative p-2 text-ink hover:text-brass transition-colors"
      aria-label={`Cart, ${count} items`}
    >
      <ShoppingBag size={20} />
      {count > 0 && (
        <span className="absolute -top-1 -right-1 bg-rust text-ink text-[10px] font-mono w-4 h-4 rounded-full flex items-center justify-center">
          {count}
        </span>
      )}
    </Link>
  );
}
