import { defineField, defineType } from "sanity";

export default defineType({
  name: "productRecommendation",
  title: "Product recommendation",
  type: "document",
  fields: [
    defineField({ name: "name", type: "localeString", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "name.en" } }),
    defineField({ name: "image", type: "image", options: { hotspot: true } }),
    defineField({ name: "description", type: "localeText" }),
    defineField({
      name: "category", type: "string",
      options: {
        list: [
          "baking-pans","mixers","decorating","kitchen-tools","measuring",
          "cookware","appliances","ingredients","books",
        ].map((v) => ({ title: v, value: v })),
      },
    }),
    defineField({
      name: "links",
      type: "array",
      of: [
        defineField({
          name: "link", type: "object", fields: [
            defineField({ name: "retailer", type: "string", options: { list: ["amazon","ksp","zap","shufersal","other"] } }),
            defineField({ name: "url", type: "url" }),
            defineField({ name: "price", type: "number" }),
            defineField({ name: "currency", type: "string", initialValue: "ILS" }),
          ],
        }),
      ],
    }),
    defineField({ name: "impartialityNote", type: "boolean", initialValue: true, description: "Confirms this is a personal recommendation, not sponsored." }),
  ],
  preview: { select: { title: "name.he", media: "image", subtitle: "category" } },
});
