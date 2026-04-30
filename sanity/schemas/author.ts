import { defineField, defineType } from "sanity";

export default defineType({
  name: "author",
  title: "Author",
  type: "document",
  fields: [
    defineField({ name: "name", type: "localeString", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "name.en" }, validation: (r) => r.required() }),
    defineField({ name: "bio", type: "localePortableText" }),
    defineField({ name: "avatar", type: "image", options: { hotspot: true } }),
    defineField({
      name: "socials",
      type: "object",
      fields: [
        defineField({ name: "instagram", type: "url" }),
        defineField({ name: "youtube", type: "url" }),
        defineField({ name: "facebook", type: "url" }),
        defineField({ name: "tiktok", type: "url" }),
      ],
    }),
  ],
  preview: { select: { title: "name.he", media: "avatar" } },
});
