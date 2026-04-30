import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { CATEGORIES, type Axis } from "@/lib/categories";

const ORDER: Axis[] = ["course", "meal", "diet", "cuisine", "occasion"];

export default async function CategoriesIndex({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;

  return (
    <div className="container-wide pb-24 pt-8">
      <h1 className="font-display text-4xl font-bold text-cocoa md:text-5xl">
        {locale === "he" ? "כל הקטגוריות" : "All categories"}
      </h1>
      <p className="mt-2 max-w-prose text-cocoa-soft">
        {locale === "he"
          ? "סינון לפי סוג מנה, ארוחה, תזונה, מטבח ואירוע."
          : "Filter by course, meal type, diet, cuisine, or occasion."}
      </p>

      <div className="mt-10 space-y-12">
        {ORDER.map((axis) => {
          const items = CATEGORIES.filter((c) => c.axis === axis);
          return (
            <section key={axis} aria-labelledby={`axis-${axis}`}>
              <h2
                id={`axis-${axis}`}
                className="font-display text-2xl font-bold text-cocoa"
              >
                {axisHeading(axis, locale)}
              </h2>
              <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {items.map((c) => (
                  <li key={c.value}>
                    <Link
                      href={`/${locale}/category/${c.axis}/${c.value}`}
                      className="flex h-full flex-col gap-1 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-cocoa/5 hover:shadow-md"
                    >
                      <span aria-hidden="true" className="text-2xl">{c.emoji}</span>
                      <span className="font-display text-base font-bold text-cocoa">
                        {c.label[locale] ?? c.label.he}
                      </span>
                      <span className="text-xs text-cocoa-soft">
                        {c.shortDescription[locale] ?? c.shortDescription.he}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}

function axisHeading(axis: Axis, locale: Locale): string {
  const m: Record<Axis, { he: string; en: string }> = {
    meal: { he: "לפי סוג ארוחה", en: "By meal type" },
    course: { he: "לפי מנה", en: "By course" },
    diet: { he: "לפי תזונה", en: "By diet" },
    cuisine: { he: "לפי מטבח", en: "By cuisine" },
    occasion: { he: "לפי אירוע", en: "By occasion" },
  };
  return m[axis][locale];
}
