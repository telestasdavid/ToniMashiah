import { defineField, defineType } from "sanity";

export default defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    defineField({ name: "siteName", type: "localeString" }),
    defineField({ name: "tagline", type: "localeString" }),
    defineField({ name: "logo", type: "image" }),
    defineField({ name: "ogImage", type: "image" }),
    defineField({ name: "primaryAuthor", type: "reference", to: [{ type: "author" }] }),
    defineField({ name: "featuredLeadMagnet", type: "reference", to: [{ type: "leadMagnet" }] }),
    defineField({
      name: "featuredRecipes",
      type: "array",
      of: [{ type: "reference", to: [{ type: "recipe" }] }],
      validation: (r) => r.max(8),
    }),
  ],
  preview: { select: { title: "siteName.he" } },
});
