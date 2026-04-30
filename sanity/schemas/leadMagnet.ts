import { defineField, defineType } from "sanity";

export default defineType({
  name: "leadMagnet",
  title: "Lead magnet",
  type: "document",
  fields: [
    defineField({ name: "title", type: "localeString", validation: (r) => r.required() }),
    defineField({ name: "subtitle", type: "localeString" }),
    defineField({ name: "ctaLabel", type: "localeString" }),
    defineField({ name: "coverImage", type: "image", options: { hotspot: true } }),
    defineField({ name: "fileHe", type: "file", description: "Hebrew PDF" }),
    defineField({ name: "fileEn", type: "file", description: "English PDF" }),
    defineField({ name: "beehiivTag", type: "string", description: "Tag applied on subscribe." }),
    defineField({ name: "active", type: "boolean", initialValue: true }),
  ],
  preview: { select: { title: "title.he", media: "coverImage" } },
});
