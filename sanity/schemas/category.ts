import { defineField, defineType } from "sanity";

export default defineType({
  name: "category",
  title: "Category",
  type: "document",
  fields: [
    defineField({
      name: "axis", type: "string",
      options: { list: ["meal", "course", "diet", "cuisine", "occasion"] },
      validation: (r) => r.required(),
    }),
    defineField({ name: "value", type: "string", validation: (r) => r.required() }),
    defineField({ name: "label", type: "localeString", validation: (r) => r.required() }),
    defineField({ name: "description", type: "localePortableText" }),
    defineField({ name: "heroImage", type: "image", options: { hotspot: true } }),
    defineField({ name: "noindex", type: "boolean", initialValue: false }),
  ],
  preview: {
    select: { axis: "axis", value: "value", title: "label.he" },
    prepare: ({ axis, value, title }) => ({ title: title ?? value, subtitle: `${axis}/${value}` }),
  },
});
