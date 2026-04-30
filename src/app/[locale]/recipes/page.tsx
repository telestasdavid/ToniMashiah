import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { getAllRecipes } from "@/lib/content";
import { RecipeTile } from "@/components/recipe/RecipeTile";

export default async function RecipesIndex({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const recipes = await getAllRecipes();

  return (
    <div className="container-wide pb-24 pt-8">
      <h1 className="font-display text-4xl font-bold text-cocoa md:text-5xl">
        {locale === "he" ? "כל המתכונים" : "All recipes"}
      </h1>
      <p className="mt-2 max-w-prose text-cocoa-soft">
        {locale === "he"
          ? `${recipes.length} מתכונים — ועוד מגיעים.`
          : `${recipes.length} recipes — more coming.`}
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {recipes.map((r, i) => (
          <RecipeTile key={r._id} recipe={r} locale={locale} priority={i < 4} />
        ))}
      </div>
    </div>
  );
}
