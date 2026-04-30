import { notFound } from "next/navigation";
import { PortableText } from "@portabletext/react";
import type { Metadata } from "next";
import { isLocale, type Locale } from "@/i18n/config";
import { findCategory, type Axis } from "@/lib/categories";
import { getRecipesByCategory } from "@/lib/content";
import { RecipeTile } from "@/components/recipe/RecipeTile";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/schema/recipe";

type Params = { locale: string; axis: string; value: string };

const VALID_AXES: Axis[] = ["meal", "course", "diet", "cuisine", "occasion"];

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { locale, axis, value } = await params;
  if (!isLocale(locale) || !VALID_AXES.includes(axis as Axis)) return {};
  const cat = findCategory(axis as Axis, value);
  if (!cat) return {};
  const label = cat.label[locale as Locale] ?? cat.label.he ?? "";
  const desc = cat.shortDescription[locale as Locale] ?? cat.shortDescription.he ?? "";
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tonimashiah.co.il";
  return {
    title: label,
    description: desc,
    alternates: {
      canonical: `${siteUrl}/${locale}/category/${axis}/${value}`,
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale: rawLocale, axis: rawAxis, value } = await params;
  if (!isLocale(rawLocale)) notFound();
  if (!VALID_AXES.includes(rawAxis as Axis)) notFound();
  const locale = rawLocale as Locale;
  const axis = rawAxis as Axis;
  const cat = findCategory(axis, value);
  if (!cat) notFound();

  const recipes = await getRecipesByCategory(axis, value);
  const label = cat.label[locale] ?? cat.label.he ?? "";
  const desc = cat.shortDescription[locale] ?? cat.shortDescription.he ?? "";
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tonimashiah.co.il";

  // Robust descriptive intro (matrix #8) — auto-derived but expandable per category in CMS later.
  const intro = [
    {
      _type: "block",
      children: [
        {
          _type: "span",
          text:
            locale === "he"
              ? `כל המתכונים בקטגוריה "${label}" — ${desc}. בחרו את המתכון שמדבר אליכם, וזכרו שכל אחד מהם נבדק במטבח של מפלצת העוגיות לפני שעלה לאוויר.`
              : `All recipes in "${label}" — ${desc}. Every recipe here has been tested in Toni's kitchen before going live.`,
        },
      ],
    },
  ];

  const breadcrumbs = [
    { name: locale === "he" ? "בית" : "Home", url: `${siteUrl}/${locale}` },
    {
      name: locale === "he" ? "קטגוריות" : "Categories",
      url: `${siteUrl}/${locale}/categories`,
    },
    { name: label, url: `${siteUrl}/${locale}/category/${axis}/${value}` },
  ];

  return (
    <div className="container-wide pb-24 pt-8">
      <header className="container-prose mx-0 px-0">
        <p className="text-xs font-bold uppercase tracking-wider text-caramel-deep">
          {axisLabel(axis, locale)}
        </p>
        <h1 className="mt-1 font-display text-4xl font-bold text-cocoa md:text-5xl">
          <span aria-hidden="true" className="me-2">{cat.emoji}</span>
          {label}
        </h1>
        <div className="prose-recipe mt-4">
          <PortableText value={intro as Parameters<typeof PortableText>[0]["value"]} />
        </div>
      </header>

      <section className="mt-10">
        {recipes.length === 0 ? (
          <p className="text-cocoa-soft">
            {locale === "he"
              ? "בקרוב — מתכונים חדשים בקטגוריה הזו."
              : "Coming soon — new recipes for this category."}
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {recipes.map((r) => (
              <RecipeTile key={r._id} recipe={r} locale={locale} />
            ))}
          </div>
        )}
      </section>

      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
    </div>
  );
}

function axisLabel(axis: Axis, locale: Locale): string {
  const m: Record<Axis, { he: string; en: string }> = {
    meal: { he: "סוג ארוחה", en: "Meal type" },
    course: { he: "מנה", en: "Course" },
    diet: { he: "תזונה", en: "Diet" },
    cuisine: { he: "מטבח", en: "Cuisine" },
    occasion: { he: "אירוע", en: "Occasion" },
  };
  return m[axis][locale];
}
