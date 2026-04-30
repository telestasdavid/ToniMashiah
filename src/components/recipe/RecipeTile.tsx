import Link from "next/link";
import Image from "next/image";
import type { Locale } from "@/i18n/config";
import type { Recipe } from "@/lib/types";
import { formatDuration } from "@/lib/duration";
import { cn } from "@/lib/cn";

export function RecipeTile({
  recipe,
  locale,
  priority = false,
}: {
  recipe: Recipe;
  locale: Locale;
  priority?: boolean;
}) {
  const title = recipe.title[locale] ?? recipe.title.he ?? "";
  const excerpt = recipe.excerpt[locale] ?? recipe.excerpt.he ?? "";
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-cocoa/5 transition hover:shadow-md">
      <Link href={`/${locale}/recipe/${recipe.slug}`} className="block">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-cocoa/5">
          <Image
            src={recipe.heroImage.url}
            alt={recipe.heroImage.alt[locale] ?? recipe.heroImage.alt.he ?? title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className={cn(
              "object-cover transition duration-500 group-hover:scale-[1.03]",
            )}
            priority={priority}
          />
        </div>
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-caramel-deep">
          {recipe.dietary.slice(0, 2).map((d) => (
            <span key={d} className="rounded-full bg-caramel/10 px-2 py-0.5">
              {dietaryLabel(d, locale)}
            </span>
          ))}
        </div>
        <h3 className="font-display text-xl font-bold text-cocoa">
          <Link href={`/${locale}/recipe/${recipe.slug}`} className="hover:underline">
            {title}
          </Link>
        </h3>
        <p className="line-clamp-2 text-sm text-cocoa-soft">{excerpt}</p>
        <div className="mt-auto flex items-center justify-between pt-2 text-xs text-cocoa/70">
          <span>{formatDuration(recipe.totalMinutes, locale)}</span>
          {recipe.rating ? (
            <span aria-label={`${recipe.rating.ratingValue} / 5`}>
              ★ {recipe.rating.ratingValue} · {recipe.rating.reviewCount}
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}

function dietaryLabel(d: Recipe["dietary"][number], locale: Locale) {
  const map: Record<string, { he: string; en: string }> = {
    parve: { he: "פרווה", en: "parve" },
    dairy: { he: "חלבי", en: "dairy" },
    meat: { he: "בשרי", en: "meat" },
    vegan: { he: "טבעוני", en: "vegan" },
    vegetarian: { he: "צמחוני", en: "vegetarian" },
    "gluten-free": { he: "ללא גלוטן", en: "gluten-free" },
    passover: { he: "כשר לפסח", en: "passover" },
  };
  return map[d]?.[locale] ?? d;
}
