"use client";

import { useMemo, useState } from "react";
import type { Locale } from "@/i18n/config";
import { t } from "@/i18n/dictionaries";
import type { Ingredient, IngredientGroup } from "@/lib/types";
import { convertQuantity, formatQuantity, type System, type Unit } from "@/lib/units";
import { cn } from "@/lib/cn";

type ComputedIngredient = Ingredient & {
  _displayAmount: number | null;
  _displayUnit: Unit;
};
type ComputedGroup = Omit<IngredientGroup, "items"> & { items: ComputedIngredient[] };

export function IngredientList({
  groups,
  baseServings,
  locale,
}: {
  groups: IngredientGroup[];
  baseServings: number;
  locale: Locale;
}) {
  const [system, setSystem] = useState<System>("metric");
  const [multiplier, setMultiplier] = useState(1);
  const servings = Math.max(1, Math.round(baseServings * multiplier));

  const computed: ComputedGroup[] = useMemo(
    () =>
      groups.map((g) => ({
        ...g,
        items: g.items.map<ComputedIngredient>((i) => {
          const scaled =
            i.amount == null ? null : Number((i.amount * multiplier).toFixed(2));
          if (scaled == null) {
            return { ...i, _displayAmount: null, _displayUnit: i.unit };
          }
          const conv = convertQuantity(scaled, i.unit, system);
          return { ...i, _displayAmount: conv.amount, _displayUnit: conv.unit };
        }),
      })),
    [groups, multiplier, system],
  );

  return (
    <section
      aria-labelledby="ingredients-heading"
      className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-cocoa/5 md:p-6"
    >
      <header className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2
          id="ingredients-heading"
          className="font-display text-2xl font-bold text-cocoa"
        >
          {t(locale, "recipe.ingredients")}
        </h2>
        <div
          role="group"
          aria-label={t(locale, "recipe.unitMetric") + " / " + t(locale, "recipe.unitImperial")}
          className="inline-flex rounded-full bg-cocoa/5 p-1"
        >
          {(["metric", "imperial"] as const).map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={system === s}
              onClick={() => setSystem(s)}
              className={cn(
                "rounded-full px-3 py-1 text-sm font-semibold transition",
                system === s ? "bg-cocoa text-cream" : "text-cocoa hover:bg-cocoa/5",
              )}
            >
              {t(locale, s === "metric" ? "recipe.unitMetric" : "recipe.unitImperial")}
            </button>
          ))}
        </div>
      </header>

      <div className="mb-4 flex items-center gap-3">
        <span className="text-sm font-semibold text-cocoa-soft">
          {t(locale, "recipe.servings")}:
        </span>
        <div
          role="group"
          aria-label={t(locale, "recipe.servingsAdjust")}
          className="flex items-center gap-2"
        >
          <button
            type="button"
            aria-label={t(locale, "recipe.decrement")}
            onClick={() => setMultiplier((m) => Math.max(0.5, +(m - 0.5).toFixed(2)))}
            className="grid h-11 w-11 place-items-center rounded-full bg-cocoa/5 text-xl font-bold text-cocoa hover:bg-cocoa/10"
          >
            −
          </button>
          <output
            aria-live="polite"
            className="min-w-[3ch] text-center text-lg font-bold text-cocoa"
          >
            {servings}
          </output>
          <button
            type="button"
            aria-label={t(locale, "recipe.increment")}
            onClick={() => setMultiplier((m) => Math.min(8, +(m + 0.5).toFixed(2)))}
            className="grid h-11 w-11 place-items-center rounded-full bg-cocoa/5 text-xl font-bold text-cocoa hover:bg-cocoa/10"
          >
            +
          </button>
        </div>
        <span className="text-xs text-cocoa/60">
          ({multiplier === 1 ? "1×" : `${multiplier}×`})
        </span>
      </div>

      <div className="space-y-5">
        {computed.map((g) => (
          <div key={g._key}>
            {g.heading && (g.heading[locale] || g.heading.he) ? (
              <h3 className="mb-2 text-sm font-bold uppercase tracking-wider text-caramel-deep">
                {g.heading[locale] ?? g.heading.he}
              </h3>
            ) : null}
            <ul className="space-y-2">
              {g.items.map((i) => (
                <li
                  key={i._key}
                  className="flex items-start gap-3 rounded-lg p-2 hover:bg-cocoa/[0.03]"
                >
                  <input
                    type="checkbox"
                    aria-label={i.name[locale] ?? i.name.he ?? ""}
                    className="mt-1.5 h-5 w-5 rounded border-cocoa/30 text-caramel focus:ring-caramel"
                  />
                  <div className="prose-recipe my-0 flex-1">
                    <strong className="font-semibold">
                      {formatQuantity(i._displayAmount, i._displayUnit, locale)}
                    </strong>{" "}
                    <span>{i.name[locale] ?? i.name.he}</span>
                    {i.note ? (
                      <span className="ms-2 text-sm text-cocoa/60">
                        ({i.note[locale] ?? i.note.he})
                      </span>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
