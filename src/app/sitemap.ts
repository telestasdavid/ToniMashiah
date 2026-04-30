import type { MetadataRoute } from "next";
import { getAllRecipes } from "@/lib/content";
import { CATEGORIES } from "@/lib/categories";
import { locales } from "@/i18n/config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tonimashiah.co.il";
  const recipes = await getAllRecipes();
  const now = new Date();

  const staticPaths = [
    "",
    "/recipes",
    "/categories",
    "/shop",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/disclosure",
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const p of staticPaths) {
      entries.push({
        url: `${base}/${locale}${p}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: p === "" ? 1.0 : 0.6,
        alternates: {
          languages: Object.fromEntries(
            locales.map((l) => [l, `${base}/${l}${p}`]),
          ),
        },
      });
    }
    for (const r of recipes) {
      entries.push({
        url: `${base}/${locale}/recipe/${r.slug}`,
        lastModified: r.lastTestedAt ? new Date(r.lastTestedAt) : now,
        changeFrequency: "monthly",
        priority: 0.8,
        alternates: {
          languages: Object.fromEntries(
            locales.map((l) => [l, `${base}/${l}/recipe/${r.slug}`]),
          ),
        },
      });
    }
    for (const c of CATEGORIES) {
      entries.push({
        url: `${base}/${locale}/category/${c.axis}/${c.value}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.5,
      });
    }
  }

  return entries;
}
