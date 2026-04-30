import { defineField, defineType } from "sanity";

export default defineType({
  name: "post",
  title: "Post (non-recipe)",
  type: "document",
  fields: [
    defineField({ name: "title", type: "localeString", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title.en" }, validation: (r) => r.required() }),
    defineField({ name: "excerpt", type: "localeText" }),
    defineField({ name: "body", type: "localePortableText" }),
    defineField({ name: "heroImage", type: "image", options: { hotspot: true } }),
    defineField({ name: "publishedAt", type: "datetime" }),
    defineField({ name: "author", type: "reference", to: [{ type: "author" }] }),
  ],
  preview: { select: { title: "title.he", media: "heroImage" } },
});
