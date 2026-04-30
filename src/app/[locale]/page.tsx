import Link from "next/link";
import Image from "next/image";
import { type Locale, isLocale } from "@/i18n/config";
import { t } from "@/i18n/dictionaries";
import { notFound } from "next/navigation";
import { getFeaturedRecipes, getAllRecipes } from "@/lib/content";
import { RecipeTile } from "@/components/recipe/RecipeTile";
import { NewsletterForm } from "@/components/newsletter/NewsletterForm";
import { CATEGORIES } from "@/lib/categories";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const featured = await getFeaturedRecipes(6);
  const hero = featured[0];
  const rest = featured.slice(1);
  const recent = (await getAllRecipes()).slice(0, 8);
  const headlineCats = CATEGORIES.filter((c) => c.axis === "course").slice(0, 5);

  return (
    <div className="pb-24">
      {/* Hero */}
      {hero ? (
        <section className="container-wide pt-6 md:pt-10">
          <Link
            href={`/${locale}/recipe/${hero.slug}`}
            className="group grid items-stretch gap-6 overflow-hidden rounded-3xl bg-cocoa text-cream md:grid-cols-2"
          >
            <div className="relative aspect-[4/3] md:aspect-auto">
              <Image
                src={hero.heroImage.url}
                alt={hero.heroImage.alt[locale as Locale] ?? hero.heroImage.alt.he ?? ""}
                fill
                priority
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover transition duration-500 group-hover:scale-[1.02]"
              />
            </div>
            <div className="flex flex-col justify-center gap-4 p-6 md:p-10">
              <span className="text-xs font-bold uppercase tracking-wider text-caramel">
                {locale === "he" ? "המומלץ של היום" : "Today's pick"}
              </span>
              <h1 className="font-display text-3xl font-bold leading-tight md:text-5xl">
                {hero.title[locale as Locale] ?? hero.title.he}
              </h1>
              <p className="text-base opacity-85 md:text-lg">
                {hero.excerpt[locale as Locale] ?? hero.excerpt.he}
              </p>
              <span className="btn-accent w-fit">
                {locale === "he" ? "התחילו לבשל" : "Start cooking"} →
              </span>
            </div>
          </Link>
        </section>
      ) : null}

      {/* Top categories grid (matrix #28) */}
      <section className="container-wide mt-12">
        <h2 className="mb-6 font-display text-2xl font-bold text-cocoa">
          {locale === "he" ? "התחלה מהירה" : "Start here"}
        </h2>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {headlineCats.map((c) => (
            <li key={c.value}>
              <Link
                href={`/${locale}/category/${c.axis}/${c.value}`}
                className="flex h-full flex-col items-start gap-2 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-cocoa/5 transition hover:shadow-md"
              >
                <span aria-hidden="true" className="text-3xl">{c.emoji}</span>
                <span className="font-display text-lg font-bold text-cocoa">
                  {c.label[locale as Locale] ?? c.label.he}
                </span>
                <span className="text-xs text-cocoa-soft">
                  {c.shortDescription[locale as Locale] ?? c.shortDescription.he}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Featured recipes */}
      {rest.length ? (
        <section className="container-wide mt-12">
          <h2 className="mb-6 font-display text-2xl font-bold text-cocoa">
            {locale === "he" ? "מומלצים החודש" : "Featured this month"}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((r) => (
              <RecipeTile key={r._id} recipe={r} locale={locale as Locale} />
            ))}
          </div>
        </section>
      ) : null}

      {/* Newsletter */}
      <section className="container-wide mt-16">
        <NewsletterForm locale={locale as Locale} variant="block" />
      </section>

      {/* Recent */}
      {recent.length ? (
        <section className="container-wide mt-16">
          <div className="mb-6 flex items-end justify-between">
            <h2 className="font-display text-2xl font-bold text-cocoa">
              {locale === "he" ? "החדש בבלוג" : "Latest"}
            </h2>
            <Link
              href={`/${locale}/recipes`}
              className="text-sm font-semibold text-caramel-deep hover:underline"
            >
              {t(locale as Locale, "nav.recipes")} →
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {recent.map((r) => (
              <RecipeTile key={r._id} recipe={r} locale={locale as Locale} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
