import { sanityClient } from "./client";
import { placeholderItems } from "../placeholder-data";

const SANITY_CONFIGURED = Boolean(sanityClient);

export type MenuItem = {
  _id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  image: any;
  category: string;
  available: boolean;
};

export type BusinessInfo = {
  name: string;
  phone: string;
  address: string;
  hours: { day: string; open: string; close: string }[];
};

export async function getMenuItems(): Promise<MenuItem[]> {
  if (!SANITY_CONFIGURED) return placeholderItems;

  try {
    const items = await sanityClient!.fetch(`
      *[_type == "product" && available == true] | order(category asc, name asc) {
        _id,
        name,
        "slug": slug.current,
        description,
        price,
        image,
        category,
        available
      }
    `);
    return items?.length ? items : placeholderItems;
  } catch (err) {
    console.warn("Sanity fetch failed, using placeholder menu data:", err);
    return placeholderItems;
  }
}

export async function getMenuItem(slug: string): Promise<MenuItem | null> {
  if (!SANITY_CONFIGURED) {
    return placeholderItems.find((i) => i.slug === slug) ?? null;
  }

  try {
    const item = await sanityClient!.fetch(
      `*[_type == "product" && slug.current == $slug][0]{
        _id, name, "slug": slug.current, description, price, image, category, available
      }`,
      { slug }
    );
    return item ?? placeholderItems.find((i) => i.slug === slug) ?? null;
  } catch (err) {
    console.warn("Sanity fetch failed, using placeholder menu data:", err);
    return placeholderItems.find((i) => i.slug === slug) ?? null;
  }
}

export async function getBusinessInfo(): Promise<BusinessInfo | null> {
  if (!SANITY_CONFIGURED) return null;
  try {
    return await sanityClient!.fetch(`*[_type == "businessInfo"][0]{
      name, phone, address, hours
    }`);
  } catch (err) {
    console.warn("Sanity fetch failed for businessInfo:", err);
    return null;
  }
}