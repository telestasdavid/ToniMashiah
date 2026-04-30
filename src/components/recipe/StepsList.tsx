import { PortableText } from "@portabletext/react";
import type { Locale } from "@/i18n/config";
import { t } from "@/i18n/dictionaries";
import type { Step } from "@/lib/types";

export function StepsList({ steps, locale }: { steps: Step[]; locale: Locale }) {
  return (
    <section aria-labelledby="instructions-heading" className="mt-8">
      <h2
        id="instructions-heading"
        className="font-display text-2xl font-bold text-cocoa"
      >
        {t(locale, "recipe.instructions")}
      </h2>
      <ol className="mt-4 space-y-6">
        {steps.map((s, idx) => {
          const blocks = (s.text[locale] ?? s.text.he ?? []) as Parameters<
            typeof PortableText
          >[0]["value"];
          return (
            <li
              key={s._key}
              id={`step-${idx + 1}`}
              className="flex gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-cocoa/5"
            >
              <span
                aria-hidden="true"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-caramel font-display text-lg font-bold text-cream"
              >
                {idx + 1}
              </span>
              <div className="prose-recipe flex-1">
                <PortableText value={blocks} />
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
