/**
 * Validates Recipe + BreadcrumbList JSON-LD on every recipe URL of the running site.
 * Usage:
 *   BASE_URL=http://localhost:3000 npm run test:schema
 */
import { sampleRecipes } from "../src/lib/fixtures.js";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";

const REQUIRED_RECIPE_FIELDS = [
  "@context", "@type", "name", "image", "author", "datePublished",
  "recipeIngredient", "recipeInstructions",
];

async function main() {
  const failures: string[] = [];
  for (const r of sampleRecipes) {
    for (const locale of ["he", "en"] as const) {
      const url = `${BASE}/${locale}/recipe/${r.slug}`;
      const res = await fetch(url);
      if (!res.ok) {
        failures.push(`${url} → HTTP ${res.status}`);
        continue;
      }
      const html = await res.text();
      const matches = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
      const blocks = matches.map((m) => {
        try { return JSON.parse(m[1] ?? "null"); } catch { return null; }
      }).filter(Boolean);
      const recipe = blocks.find((b) => b?.["@type"] === "Recipe");
      const crumbs = blocks.find((b) => b?.["@type"] === "BreadcrumbList");
      if (!recipe) { failures.push(`${url} → missing Recipe JSON-LD`); continue; }
      if (!crumbs) { failures.push(`${url} → missing BreadcrumbList JSON-LD`); continue; }
      for (const f of REQUIRED_RECIPE_FIELDS) {
        if (!(f in recipe)) failures.push(`${url} → Recipe missing field "${f}"`);
      }
    }
  }
  if (failures.length) {
    console.error(`✗ ${failures.length} schema problems:`);
    for (const f of failures) console.error("  -", f);
    process.exit(1);
  }
  console.log(`✓ All recipe pages emit valid Recipe + BreadcrumbList JSON-LD.`);
}

main().catch((e) => { console.error(e); process.exit(1); });
