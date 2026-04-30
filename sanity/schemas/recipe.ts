import { defineField, defineType } from "sanity";

export default defineType({
  name: "recipe",
  title: "Recipe",
  type: "document",
  fieldsets: [
    { name: "core", title: "Core" },
    { name: "taxonomy", title: "Taxonomy" },
    { name: "timing", title: "Timing & yield" },
    { name: "content", title: "Content" },
    { name: "media", title: "Media" },
    { name: "extras", title: "Extras" },
  ],
  fields: [
    defineField({ name: "title", type: "localeString", fieldset: "core", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      type: "slug",
      fieldset: "core",
      options: { source: "title.en", maxLength: 80 },
      validation: (r) => r.required(),
    }),
    defineField({ name: "excerpt", type: "localeText", fieldset: "core" }),
    defineField({ name: "intro", type: "localePortableText", fieldset: "content" }),

    defineField({ name: "heroImage", type: "image", fieldset: "media", options: { hotspot: true } }),
    defineField({ name: "heroImageAlt", type: "localeString", fieldset: "media" }),
    defineField({ name: "videoMuxId", type: "string", fieldset: "media" }),

    defineField({ name: "publishedAt", type: "datetime", fieldset: "core", validation: (r) => r.required() }),
    defineField({ name: "lastTestedAt", type: "datetime", fieldset: "core" }),

    defineField({ name: "prepMinutes", type: "number", fieldset: "timing" }),
    defineField({ name: "cookMinutes", type: "number", fieldset: "timing" }),
    defineField({ name: "totalMinutes", type: "number", fieldset: "timing" }),
    defineField({ name: "servings", type: "number", fieldset: "timing", validation: (r) => r.required().min(1) }),
    defineField({ name: "yieldText", type: "localeString", fieldset: "timing" }),

    defineField({
      name: "mealType", type: "array", of: [{ type: "string" }], fieldset: "taxonomy",
      options: { list: ["breakfast","lunch","dinner","dessert","snack","holiday-table"].map(v=>({title:v,value:v})) },
    }),
    defineField({
      name: "course", type: "array", of: [{ type: "string" }], fieldset: "taxonomy",
      options: { list: ["cakes","cookies","breads","pies-tarts","savory-pastry","mains","sides","salads","soups","sauces"].map(v=>({title:v,value:v})) },
    }),
    defineField({
      name: "dietary", type: "array", of: [{ type: "string" }], fieldset: "taxonomy",
      options: { list: ["parve","dairy","meat","vegan","vegetarian","gluten-free","passover"].map(v=>({title:v,value:v})) },
    }),
    defineField({
      name: "cuisine", type: "array", of: [{ type: "string" }], fieldset: "taxonomy",
      options: { list: ["israeli","iraqi-jewish","egyptian-jewish","mediterranean","american-classic","european"].map(v=>({title:v,value:v})) },
    }),
    defineField({
      name: "occasion", type: "array", of: [{ type: "string" }], fieldset: "taxonomy",
      options: { list: ["shabbat","rosh-hashanah","passover","hanukkah","purim","weeknight","kids-friendly","entertaining"].map(v=>({title:v,value:v})) },
    }),
    defineField({ name: "keywords", type: "localeString", fieldset: "taxonomy" }),

    defineField({
      name: "ingredientGroups", type: "array", of: [{ type: "ingredientGroup" }],
      fieldset: "content", validation: (r) => r.required().min(1),
    }),
    defineField({
      name: "steps", type: "array", of: [{ type: "step" }],
      fieldset: "content", validation: (r) => r.required().min(1),
    }),
    defineField({ name: "notes", type: "localePortableText", fieldset: "content" }),

    defineField({ name: "equipment", type: "array", of: [{ type: "equipment" }], fieldset: "extras" }),
    defineField({ name: "nutrition", type: "nutrition", fieldset: "extras" }),
    defineField({ name: "author", type: "reference", to: [{ type: "author" }], fieldset: "core", validation: (r) => r.required() }),

    defineField({ name: "legacyUrl", type: "url", fieldset: "extras", description: "Original Blogspot URL for redirect mapping." }),
  ],
  preview: {
    select: { title: "title.he", subtitle: "title.en", media: "heroImage" },
  },
});
