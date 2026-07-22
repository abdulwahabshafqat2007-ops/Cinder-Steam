import { notFound } from "next/navigation";
import Image from "next/image";
import { getMenuItem } from "@/lib/sanity/queries";
import { urlFor } from "@/lib/sanity/image";
import { formatPrice } from "@/lib/utils";

export default async function MenuItemPage({
  params,
}: {
  params: { slug: string };
}) {
  const item = await getMenuItem(params.slug);
  if (!item) notFound();

  return (
    <div className="max-w-3xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10">
      <div className="aspect-square bg-bg-alt rounded-2xl overflow-hidden relative">
        {item.image ? (
          <Image
            src={urlFor(item.image).width(600).height(600).url()}
            alt={item.name}
            fill
            className="object-cover"
          />
        ) : null}
      </div>
      <div>
        <h1 className="font-display italic text-3xl mb-2">{item.name}</h1>
        <p className="font-mono text-brass text-lg mb-6">
          {formatPrice(item.price)}
        </p>
        <p className="text-muted leading-relaxed">{item.description}</p>
      </div>
    </div>
  );
}
