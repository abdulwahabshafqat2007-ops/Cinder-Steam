export default {
  name: "product",
  title: "Menu Item",
  type: "document",
  fields: [
    { name: "name", title: "Name", type: "string", validation: (R: any) => R.required() },
    { name: "slug", title: "Slug", type: "slug", options: { source: "name" }, validation: (R: any) => R.required() },
    { name: "description", title: "Description", type: "text" },
    { name: "price", title: "Price (in cents)", type: "number", validation: (R: any) => R.required().positive() },
    { name: "image", title: "Image", type: "image", options: { hotspot: true } },
    {
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Coffee", value: "coffee" },
          { title: "Tea", value: "tea" },
          { title: "Pastries", value: "pastries" },
          { title: "Breakfast", value: "breakfast" },
        ],
      },
    },
    { name: "available", title: "Available for order", type: "boolean", initialValue: true },
  ],
};
