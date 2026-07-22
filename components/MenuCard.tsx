"use client";

import Image from "next/image";
import { urlFor } from "@/lib/sanity/image";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/lib/cart-context";
import type { MenuItem } from "@/lib/sanity/queries";

export default function MenuCard({ item }: { item: MenuItem }) {
  const { addItem } = useCart();

  return (
    <div className="group bg-bg-alt rounded-2xl overflow-hidden border border-bg-raised hover:border-brass-dim transition-colors">
      <div className="aspect-[4/3] bg-bg-raised relative">
        {item.image ? (
          <Image
            src={urlFor(item.image).width(500).height(375).url()}
            alt={item.name}
            fill
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted text-sm">
            No image
          </div>
        )}
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-1">
          <h3 className="font-display text-lg leading-tight">{item.name}</h3>
          <span className="font-mono text-sm text-brass shrink-0">
            {formatPrice(item.price)}
          </span>
        </div>
        <p className="text-muted text-sm mb-4 line-clamp-2">{item.description}</p>
        <button
          onClick={() =>
            addItem({ id: item._id, name: item.name, price: item.price })
          }
          className="w-full text-sm py-2 rounded-full border border-brass text-brass hover:bg-brass hover:text-bg transition-colors"
        >
          Add to order
        </button>
      </div>
    </div>
  );
}
