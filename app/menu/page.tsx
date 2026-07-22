import { getMenuItems } from "@/lib/sanity/queries";
import MenuCard from "@/components/MenuCard";

export const revalidate = 60;

const CATEGORY_LABELS: Record<string, string> = {
  coffee: "Coffee",
  tea: "Tea",
  pastries: "Pastries",
  breakfast: "Breakfast",
};

export default async function MenuPage() {
  const items = await getMenuItems();

  const grouped = items.reduce<Record<string, typeof items>>((acc, item) => {
    (acc[item.category] ||= []).push(item);
    return acc;
  }, {});

  const categories = Object.keys(grouped);

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="font-display italic text-4xl mb-2">Menu</h1>
      <p className="text-muted mb-12">
        Everything below is available for pickup ordering.
      </p>

      {categories.length === 0 && (
        <p className="text-muted">
          No items yet — add products in the Sanity Studio to see them here.
        </p>
      )}

      {categories.map((cat) => (
        <div key={cat} className="mb-14">
          <h2 className="font-mono text-xs tracking-widest uppercase text-sage mb-6">
            {CATEGORY_LABELS[cat] ?? cat}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {grouped[cat].map((item) => (
              <MenuCard key={item._id} item={item} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
