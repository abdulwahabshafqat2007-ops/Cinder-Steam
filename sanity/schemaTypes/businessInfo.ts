export default {
  name: "businessInfo",
  title: "Business Info",
  type: "document",
  __experimental_actions: ["update", "publish"],
  fields: [
    { name: "name", title: "Business name", type: "string" },
    { name: "phone", title: "Phone", type: "string" },
    { name: "address", title: "Address", type: "text" },
    {
      name: "hours",
      title: "Hours",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "day", type: "string", title: "Day range (e.g. Mon-Fri)" },
            { name: "open", type: "string", title: "Opens" },
            { name: "close", type: "string", title: "Closes" },
          ],
        },
      ],
    },
    { name: "socialLinks", title: "Social links", type: "array", of: [{ type: "url" }] },
  ],
};
