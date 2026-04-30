import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { t } from "@/i18n/dictionaries";
import { getAllRecipes } from "@/lib/content";
import { RecipeTile } from "@/components/recipe/RecipeTile";

export const metadata = { robots: { index: false, follow: true } };

export default async function SearchPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ q?: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const { q = "" } = await searchParams;
  const query = q.trim().toLowerCase();
  const all = await getAllRecipes();
  const results = query
    ? all.filter((r) => {
        const fields = [
          r.title.he,
          r.title.en,
          r.excerpt.he,
          r.excerpt.en,
          r.keywords.he,
          r.keywords.en,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return fields.includes(query);
      })
    : [];

  return (
    <div className="container-wide pb-24 pt-8">
      <h1 className="font-display text-4xl font-bold text-cocoa">
        {t(locale, "nav.search")}
      </h1>
      <form
        method="get"
        action={`/${locale}/search`}
        role="search"
        className="mt-6 flex gap-2"
      >
        <label htmlFor="search-q" className="sr-only">
          {t(locale, "common.search")}
        </label>
        <input
          id="search-q"
          name="q"
          type="search"
          defaultValue={q}
          placeholder={t(locale, "common.search")}
          className="min-h-[48px] w-full rounded-full border-0 bg-white px-5 text-base ring-2 ring-cocoa/10 focus:ring-caramel"
        />
        <button type="submit" className="btn-primary">
          {t(locale, "nav.search")}
        </button>
      </form>

      {q ? (
        <p className="mt-6 text-sm text-cocoa-soft">
          {locale === "he"
            ? `נמצאו ${results.length} מתכונים עבור "${q}".`
            : `${results.length} recipes for "${q}".`}
        </p>
      ) : (
        <p className="mt-6 text-sm text-cocoa-soft">
          {locale === "he"
            ? "התחילו להקליד מתכון, מצרך או חג."
            : "Start typing a recipe, ingredient, or holiday."}
        </p>
      )}

      {results.length ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {results.map((r) => (
            <RecipeTile key={r._id} recipe={r} locale={locale} />
          ))}
        </div>
      ) : (
        q && (
          <div className="mt-8">
            <Link
              href={`/${locale}/recipes`}
              className="text-sm font-semibold text-caramel-deep underline"
            >
              {t(locale, "nav.recipes")} →
            </Link>
          </div>
        )
      )}
    </div>
  );
}
