import { defineField, defineType } from "sanity";

const LOCALES = ["he", "en"] as const;

export const localeString = defineType({
  name: "localeString",
  title: "Localized string",
  type: "object",
  fields: LOCALES.map((l) =>
    defineField({ name: l, title: l.toUpperCase(), type: "string" }),
  ),
});

export const localeText = defineType({
  name: "localeText",
  title: "Localized text",
  type: "object",
  fields: LOCALES.map((l) =>
    defineField({ name: l, title: l.toUpperCase(), type: "text", rows: 3 }),
  ),
});

export const localePortableText = defineType({
  name: "localePortableText",
  title: "Localized rich text",
  type: "object",
  fields: LOCALES.map((l) =>
    defineField({
      name: l,
      title: l.toUpperCase(),
      type: "array",
      of: [
        { type: "block" },
        { type: "image", options: { hotspot: true } },
      ],
    }),
  ),
});

export const ingredient = defineType({
  name: "ingredient",
  title: "Ingredient",
  type: "object",
  fields: [
    defineField({ name: "amount", type: "number" }),
    defineField({
      name: "unit",
      type: "string",
      options: {
        list: [
          "g", "kg", "ml", "l", "tsp", "tbsp", "cup", "oz", "lb", "fl_oz", "piece", "pinch", "to_taste",
        ].map((v) => ({ title: v, value: v })),
      },
      validation: (r) => r.required(),
    }),
    defineField({ name: "name", type: "localeString", validation: (r) => r.required() }),
    defineField({ name: "note", type: "localeString" }),
  ],
  preview: {
    select: { amount: "amount", unit: "unit", name: "name.he" },
    prepare: ({ amount, unit, name }) => ({
      title: `${amount ?? ""} ${unit ?? ""} ${name ?? ""}`.trim(),
    }),
  },
});

export const ingredientGroup = defineType({
  name: "ingredientGroup",
  title: "Ingredient group",
  type: "object",
  fields: [
    defineField({ name: "heading", type: "localeString" }),
    defineField({
      name: "items",
      type: "array",
      of: [{ type: "ingredient" }],
      validation: (r) => r.required().min(1),
    }),
  ],
  preview: {
    select: { heading: "heading.he", items: "items" },
    prepare: ({ heading, items }) => ({
      title: heading ?? "Group",
      subtitle: `${items?.length ?? 0} items`,
    }),
  },
});

export const step = defineType({
  name: "step",
  title: "Step",
  type: "object",
  fields: [
    defineField({ name: "text", type: "localePortableText", validation: (r) => r.required() }),
    defineField({ name: "image", type: "image", options: { hotspot: true } }),
    defineField({ name: "videoClipId", type: "string", description: "Mux Asset ID" }),
  ],
});

export const nutrition = defineType({
  name: "nutrition",
  title: "Nutrition",
  type: "object",
  fields: [
    defineField({ name: "calories", type: "number" }),
    defineField({ name: "carbohydrateContent", type: "number" }),
    defineField({ name: "proteinContent", type: "number" }),
    defineField({ name: "fatContent", type: "number" }),
    defineField({ name: "saturatedFatContent", type: "number" }),
    defineField({ name: "fiberContent", type: "number" }),
    defineField({ name: "sugarContent", type: "number" }),
    defineField({ name: "sodiumContent", type: "number" }),
    defineField({ name: "servingSize", type: "string" }),
  ],
});

export const equipment = defineType({
  name: "equipment",
  title: "Equipment",
  type: "object",
  fields: [
    defineField({ name: "name", type: "localeString", validation: (r) => r.required() }),
    defineField({ name: "affiliateUrl", type: "url" }),
    defineField({
      name: "retailer",
      type: "string",
      options: {
        list: ["amazon", "ksp", "zap", "shufersal", "other"].map((v) => ({ title: v, value: v })),
      },
    }),
  ],
});
