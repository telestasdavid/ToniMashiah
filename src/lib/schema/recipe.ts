import type { Locale } from "@/i18n/config";
import type { Recipe } from "@/lib/types";
import { minutesToISODuration } from "@/lib/duration";
import { unitLabel } from "@/lib/units";

export function buildRecipeJsonLd(recipe: Recipe, locale: Locale, siteUrl: string) {
  const url = `${siteUrl}/${locale}/recipe/${recipe.slug}`;
  const ingredients = recipe.ingredientGroups.flatMap((g) =>
    g.items.map((i) => {
      const name = i.name[locale] ?? i.name.he ?? "";
      if (i.amount == null) return name;
      const u = i.unit === "piece" ? "" : ` ${unitLabel(i.unit, locale)}`;
      return `${i.amount}${u} ${name}`.trim();
    }),
  );

  const steps = recipe.steps.map((s, idx) => {
    const blocks = (s.text[locale] ?? s.text.he ?? []) as Array<{
      children?: Array<{ text?: string }>;
    }>;
    const text = blocks
      .map((b) => (b.children ?? []).map((c) => c.text ?? "").join(""))
      .join("\n")
      .trim();
    return {
      "@type": "HowToStep",
      name: `${locale === "he" ? "שלב" : "Step"} ${idx + 1}`,
      text,
      url: `${url}#step-${idx + 1}`,
    };
  });

  const json = {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: recipe.title[locale] ?? recipe.title.he,
    description: recipe.excerpt[locale] ?? recipe.excerpt.he,
    image: [recipe.heroImage.url],
    author: {
      "@type": "Person",
      name: recipe.author.name[locale] ?? recipe.author.name.he,
      url: `${siteUrl}/${locale}/about`,
    },
    datePublished: recipe.publishedAt,
    dateModified: recipe.lastTestedAt ?? recipe.publishedAt,
    prepTime: minutesToISODuration(recipe.prepMinutes),
    cookTime: minutesToISODuration(recipe.cookMinutes),
    totalTime: minutesToISODuration(recipe.totalMinutes),
    recipeYield: `${recipe.servings}`,
    recipeCategory: recipe.course[0],
    recipeCuisine: recipe.cuisine[0],
    keywords: recipe.keywords[locale] ?? recipe.keywords.he,
    suitableForDiet: recipe.dietary
      .map((d) => DIET_TO_SCHEMA[d])
      .filter((v): v is string => Boolean(v)),
    recipeIngredient: ingredients,
    recipeInstructions: steps,
    nutrition: recipe.nutrition
      ? {
          "@type": "NutritionInformation",
          calories: recipe.nutrition.calories
            ? `${recipe.nutrition.calories} kcal`
            : undefined,
          carbohydrateContent: numStr(recipe.nutrition.carbohydrateContent, "g"),
          proteinContent: numStr(recipe.nutrition.proteinContent, "g"),
          fatContent: numStr(recipe.nutrition.fatContent, "g"),
          fiberContent: numStr(recipe.nutrition.fiberContent, "g"),
          sugarContent: numStr(recipe.nutrition.sugarContent, "g"),
          sodiumContent: numStr(recipe.nutrition.sodiumContent, "mg"),
          servingSize: recipe.nutrition.servingSize,
        }
      : undefined,
    aggregateRating: recipe.rating
      ? {
          "@type": "AggregateRating",
          ratingValue: recipe.rating.ratingValue,
          reviewCount: recipe.rating.reviewCount,
          bestRating: 5,
          worstRating: 1,
        }
      : undefined,
    video: recipe.videoMuxId
      ? {
          "@type": "VideoObject",
          name: recipe.title[locale] ?? recipe.title.he,
          thumbnailUrl: [`https://image.mux.com/${recipe.videoMuxId}/thumbnail.jpg`],
          contentUrl: `https://stream.mux.com/${recipe.videoMuxId}.m3u8`,
          uploadDate: recipe.publishedAt,
        }
      : undefined,
    mainEntityOfPage: url,
  };

  return prune(json);
}

const DIET_TO_SCHEMA: Record<string, string | undefined> = {
  vegan: "https://schema.org/VeganDiet",
  vegetarian: "https://schema.org/VegetarianDiet",
  "gluten-free": "https://schema.org/GlutenFreeDiet",
  parve: "https://schema.org/KosherDiet",
  passover: "https://schema.org/KosherDiet",
};

function numStr(n: number | undefined, unit: string): string | undefined {
  return typeof n === "number" ? `${n} ${unit}` : undefined;
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; url: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  };
}

export function buildPersonJsonLd(siteUrl: string, locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: locale === "he" ? "טוני משיח" : "Toni Mashiah",
    alternateName: "Cookie Monster",
    url: `${siteUrl}/${locale}/about`,
    sameAs: [
      "https://www.youtube.com/@--ToniMashiah",
      "https://www.instagram.com/cookie_monster_toni_mashiah/",
      "https://cookiemonstertonimashiah.blogspot.com/",
    ],
    jobTitle: locale === "he" ? "אופה ויוצרת תוכן קולינרי" : "Baker & culinary creator",
  };
}

export function buildWebsiteJsonLd(siteUrl: string, locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: locale === "he" ? "מפלצת העוגיות — טוני משיח" : "Cookie Monster — Toni Mashiah",
    url: `${siteUrl}/${locale}`,
    inLanguage: locale === "he" ? "he-IL" : "en-US",
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteUrl}/${locale}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

function prune<T>(value: T): T {
  if (Array.isArray(value)) {
    return value
      .map(prune)
      .filter((v) => v !== undefined && v !== null && !(Array.isArray(v) && v.length === 0)) as unknown as T;
  }
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      const pv = prune(v);
      if (
        pv !== undefined &&
        pv !== null &&
        !(typeof pv === "string" && pv.length === 0) &&
        !(Array.isArray(pv) && pv.length === 0)
      ) {
        out[k] = pv;
      }
    }
    return out as T;
  }
  return value;
}
