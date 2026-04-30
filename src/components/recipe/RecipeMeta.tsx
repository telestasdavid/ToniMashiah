import type { Locale } from "@/i18n/config";
import { t } from "@/i18n/dictionaries";
import { formatDuration } from "@/lib/duration";

export function RecipeMeta({
  prep,
  cook,
  total,
  servings,
  locale,
}: {
  prep?: number;
  cook?: number;
  total?: number;
  servings: number;
  locale: Locale;
}) {
  const items = [
    { label: t(locale, "recipe.prepTime"), value: formatDuration(prep, locale) },
    { label: t(locale, "recipe.cookTime"), value: formatDuration(cook, locale) },
    { label: t(locale, "recipe.totalTime"), value: formatDuration(total, locale) },
    { label: t(locale, "recipe.servings"), value: String(servings) },
  ];
  return (
    <dl className="grid grid-cols-2 gap-3 rounded-2xl bg-cocoa text-cream md:grid-cols-4">
      {items.map((i) => (
        <div key={i.label} className="px-4 py-3 text-center">
          <dt className="text-xs uppercase tracking-wider opacity-70">{i.label}</dt>
          <dd className="mt-1 font-display text-lg font-bold">{i.value}</dd>
        </div>
      ))}
    </dl>
  );
}
