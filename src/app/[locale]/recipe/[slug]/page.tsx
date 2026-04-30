import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { PortableText } from "@portabletext/react";
import { isLocale, type Locale } from "@/i18n/config";
import { t } from "@/i18n/dictionaries";
import { getAllRecipes, getRecipeBySlug, getRelatedRecipes } from "@/lib/content";
import { RecipeMeta } from "@/components/recipe/RecipeMeta";
import { IngredientList } from "@/components/recipe/IngredientList";
import { StepsList } from "@/components/recipe/StepsList";
import { RecipeTile } from "@/components/recipe/RecipeTile";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd, buildRecipeJsonLd } from "@/lib/schema/recipe";
import { formatDuration } from "@/lib/duration";

type Params = { locale: string; slug: string };

export async function generateStaticParams() {
  const recipes = await getAllRecipes();
  return recipes.flatMap((r) =>
    ["he", "en"].map((locale) => ({ locale, slug: r.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const recipe = await getRecipeBySlug(slug);
  if (!recipe) return {};
  const title = recipe.title[locale] ?? recipe.title.he ?? "";
  const description = recipe.excerpt[locale] ?? recipe.excerpt.he ?? "";
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tonimashiah.co.il";
  return {
    title,
    description,
    alternates: {
      canonical: `${siteUrl}/${locale}/recipe/${slug}`,
      languages: {
        he: `${siteUrl}/he/recipe/${slug}`,
        en: `${siteUrl}/en/recipe/${slug}`,
        "x-default": `${siteUrl}/he/recipe/${slug}`,
      },
    },
    openGraph: {
      title,
      description,
      images: [recipe.heroImage.url],
      type: "article",
    },
  };
}

export default async function RecipePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const recipe = await getRecipeBySlug(slug);
  if (!recipe) notFound();

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tonimashiah.co.il";
  const url = `${siteUrl}/${locale}/recipe/${slug}`;
  const title = recipe.title[locale] ?? recipe.title.he ?? "";
  const excerpt = recipe.excerpt[locale] ?? recipe.excerpt.he ?? "";
  const intro = (recipe.intro[locale] ?? recipe.intro.he ?? []) as Parameters<
    typeof PortableText
  >[0]["value"];
  const related = await getRelatedRecipes(slug, 4);

  const breadcrumbs = [
    { name: locale === "he" ? "בית" : "Home", url: `${siteUrl}/${locale}` },
    {
      name: locale === "he" ? "מתכונים" : "Recipes",
      url: `${siteUrl}/${locale}/recipes`,
    },
    { name: title, url },
  ];

  return (
    <article className="pb-24">
      {/* Title block */}
      <div className="container-prose pt-8">
        <nav aria-label="Breadcrumb" className="mb-4 text-xs text-cocoa/60">
          <ol className="flex flex-wrap gap-2">
            {breadcrumbs.map((b, i) => (
              <li key={b.url} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden="true">/</span>}
                {i === breadcrumbs.length - 1 ? (
                  <span aria-current="page">{b.name}</span>
                ) : (
                  <Link href={b.url.replace(siteUrl, "")} className="hover:underline">
                    {b.name}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="font-display text-3xl font-bold leading-tight text-cocoa md:text-5xl">
          {title}
        </h1>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-cocoa-soft">
          <span>
            {locale === "he" ? "מאת" : "By"}{" "}
            <Link href={`/${locale}/about`} className="font-semibold text-cocoa hover:underline">
              {recipe.author.name[locale] ?? recipe.author.name.he}
            </Link>
          </span>
          {recipe.lastTestedAt ? (
            <span>
              · {t(locale, "recipe.lastTested")}: {recipe.lastTestedAt}
            </span>
          ) : null}
          {recipe.rating ? (
            <span aria-label={`${recipe.rating.ratingValue} / 5`}>
              · ★ {recipe.rating.ratingValue} ({recipe.rating.reviewCount})
            </span>
          ) : null}
        </div>
        <p className="mt-4 text-lg text-cocoa-soft">{excerpt}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          <a href="#recipe-card" className="btn-primary">
            ↓ {t(locale, "recipe.jumpToRecipe")}
          </a>
          <a
            href={`/${locale}/recipe/${slug}/print`}
            className="btn-ghost"
          >
            🖨 {t(locale, "recipe.print")}
          </a>
        </div>

        <ul className="mt-4 flex flex-wrap gap-2" aria-label={locale === "he" ? "סוג כשרות" : "Dietary"}>
          {recipe.dietary.map((d) => (
            <li
              key={d}
              className="rounded-full border border-cocoa/15 bg-white px-3 py-1 text-xs font-semibold text-cocoa"
            >
              {t(locale, `recipe.dietary.${d === "gluten-free" ? "gf" : d}`)}
            </li>
          ))}
        </ul>
      </div>

      {/* Hero image */}
      <div className="container-wide mt-8">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl bg-cocoa/5">
          <Image
            src={recipe.heroImage.url}
            alt={recipe.heroImage.alt[locale] ?? recipe.heroImage.alt.he ?? title}
            fill
            priority
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      {/* Narrative intro (slows scroll for ad viewability — matrix #77) */}
      <div className="container-prose mt-10">
        <div className="prose-recipe">
          <PortableText value={intro} />
        </div>
      </div>

      {/* Recipe card */}
      <div id="recipe-card" className="container-prose mt-12 scroll-mt-24">
        <div className="recipe-card space-y-5">
          <RecipeMeta
            prep={recipe.prepMinutes}
            cook={recipe.cookMinutes}
            total={recipe.totalMinutes}
            servings={recipe.servings}
            locale={locale}
          />
          <IngredientList
            groups={recipe.ingredientGroups}
            baseServings={recipe.servings}
            locale={locale}
          />
          <StepsList steps={recipe.steps} locale={locale} />

          {recipe.notes ? (
            <section className="rounded-2xl bg-sage/10 p-5 ring-1 ring-sage/30">
              <h2 className="font-display text-xl font-bold text-cocoa">
                {t(locale, "recipe.notes")}
              </h2>
              <div className="prose-recipe mt-2">
                <PortableText
                  value={
                    (recipe.notes[locale] ?? recipe.notes.he ?? []) as Parameters<
                      typeof PortableText
                    >[0]["value"]
                  }
                />
              </div>
            </section>
          ) : null}

          {recipe.nutrition ? (
            <section
              aria-labelledby="nutrition-heading"
              className="rounded-2xl bg-white p-5 ring-1 ring-cocoa/10"
            >
              <h2
                id="nutrition-heading"
                className="font-display text-xl font-bold text-cocoa"
              >
                {t(locale, "recipe.nutrition")}
              </h2>
              <p className="mt-1 text-sm text-cocoa-soft">
                {locale === "he"
                  ? "נתונים תזונתיים מוערכים לכל מנה."
                  : "Estimated per serving."}
              </p>
              <dl className="mt-3 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                {recipe.nutrition.calories ? (
                  <Stat label={locale === "he" ? "קלוריות" : "Calories"} value={`${recipe.nutrition.calories}`} />
                ) : null}
                {recipe.nutrition.proteinContent ? (
                  <Stat label={locale === "he" ? "חלבון" : "Protein"} value={`${recipe.nutrition.proteinContent}g`} />
                ) : null}
                {recipe.nutrition.carbohydrateContent ? (
                  <Stat label={locale === "he" ? "פחמימה" : "Carbs"} value={`${recipe.nutrition.carbohydrateContent}g`} />
                ) : null}
                {recipe.nutrition.fatContent ? (
                  <Stat label={locale === "he" ? "שומן" : "Fat"} value={`${recipe.nutrition.fatContent}g`} />
                ) : null}
              </dl>
            </section>
          ) : null}

          <p className="text-center text-xs text-cocoa/60">
            {locale === "he" ? "סה״כ" : "Total"}: {formatDuration(recipe.totalMinutes, locale)}
          </p>
        </div>
      </div>

      {/* Related */}
      {related.length ? (
        <section className="container-wide mt-16">
          <h2 className="mb-6 font-display text-2xl font-bold text-cocoa">
            {locale === "he" ? "מתכונים שאולי תאהבו" : "You may also love"}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => (
              <RecipeTile key={r._id} recipe={r} locale={locale} />
            ))}
          </div>
        </section>
      ) : null}

      <JsonLd data={buildRecipeJsonLd(recipe, locale, siteUrl)} />
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
    </article>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wider text-cocoa/60">{label}</dt>
      <dd className="font-display text-lg font-bold text-cocoa">{value}</dd>
    </div>
  );
}
