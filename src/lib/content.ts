import type { Recipe } from "./types";
import { sampleRecipes } from "./fixtures";

/**
 * Content access layer. While Sanity is being set up, returns local fixtures
 * so the site renders end-to-end. Once `NEXT_PUBLIC_SANITY_PROJECT_ID` is set,
 * swap implementations to query Sanity via GROQ.
 */

export async function getAllRecipes(): Promise<Recipe[]> {
  return sampleRecipes;
}

export async function getRecipeBySlug(slug: string): Promise<Recipe | null> {
  return sampleRecipes.find((r) => r.slug === slug) ?? null;
}

export async function getFeaturedRecipes(limit = 6): Promise<Recipe[]> {
  return sampleRecipes.slice(0, limit);
}

export async function getRelatedRecipes(slug: string, limit = 4): Promise<Recipe[]> {
  return sampleRecipes.filter((r) => r.slug !== slug).slice(0, limit);
}

export async function getRecipesByCategory(
  axis: string,
  value: string,
): Promise<Recipe[]> {
  return sampleRecipes.filter((r) => {
    switch (axis) {
      case "meal":
        return r.mealType.includes(value as Recipe["mealType"][number]);
      case "course":
        return r.course.includes(value as Recipe["course"][number]);
      case "diet":
        return r.dietary.includes(value as Recipe["dietary"][number]);
      case "cuisine":
        return r.cuisine.includes(value as Recipe["cuisine"][number]);
      case "occasion":
        return r.occasion.includes(value as Recipe["occasion"][number]);
      default:
        return false;
    }
  });
}
