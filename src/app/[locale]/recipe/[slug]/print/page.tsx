import { notFound } from "next/navigation";
import { PortableText } from "@portabletext/react";
import { getRecipeBySlug } from "@/lib/content";
import { isLocale, type Locale } from "@/i18n/config";
import { t } from "@/i18n/dictionaries";
import { formatDuration } from "@/lib/duration";
import { formatQuantity } from "@/lib/units";

export const metadata = { robots: { index: false, follow: false } };

export default async function PrintPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const recipe = await getRecipeBySlug(slug);
  if (!recipe) notFound();

  const title = recipe.title[locale] ?? recipe.title.he ?? "";

  return (
    <article className="container-prose py-8 print:py-0">
      <h1 className="font-display text-3xl font-bold text-cocoa">{title}</h1>
      <p className="mt-2 text-sm text-cocoa-soft">
        {locale === "he" ? "מאת" : "By"} {recipe.author.name[locale] ?? recipe.author.name.he}
      </p>
      <dl className="mt-4 grid grid-cols-4 gap-3 text-sm">
        <div><dt className="opacity-60">{t(locale, "recipe.prepTime")}</dt><dd className="font-bold">{formatDuration(recipe.prepMinutes, locale)}</dd></div>
        <div><dt className="opacity-60">{t(locale, "recipe.cookTime")}</dt><dd className="font-bold">{formatDuration(recipe.cookMinutes, locale)}</dd></div>
        <div><dt className="opacity-60">{t(locale, "recipe.totalTime")}</dt><dd className="font-bold">{formatDuration(recipe.totalMinutes, locale)}</dd></div>
        <div><dt className="opacity-60">{t(locale, "recipe.servings")}</dt><dd className="font-bold">{recipe.servings}</dd></div>
      </dl>

      <h2 className="mt-6 font-display text-xl font-bold text-cocoa">{t(locale, "recipe.ingredients")}</h2>
      {recipe.ingredientGroups.map((g) => (
        <div key={g._key} className="mt-3">
          {g.heading && (g.heading[locale] || g.heading.he) ? (
            <h3 className="text-sm font-bold uppercase tracking-wider text-cocoa-soft">
              {g.heading[locale] ?? g.heading.he}
            </h3>
          ) : null}
          <ul className="mt-1 list-disc ps-6">
            {g.items.map((i) => (
              <li key={i._key}>
                <strong>{formatQuantity(i.amount, i.unit, locale)}</strong>{" "}
                {i.name[locale] ?? i.name.he}
              </li>
            ))}
          </ul>
        </div>
      ))}

      <h2 className="mt-6 font-display text-xl font-bold text-cocoa">{t(locale, "recipe.instructions")}</h2>
      <ol className="mt-3 list-decimal space-y-3 ps-6">
        {recipe.steps.map((s) => (
          <li key={s._key}>
            <PortableText
              value={
                (s.text[locale] ?? s.text.he ?? []) as Parameters<typeof PortableText>[0]["value"]
              }
            />
          </li>
        ))}
      </ol>
    </article>
  );
}
