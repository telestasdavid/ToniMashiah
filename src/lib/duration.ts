/**
 * Convert minutes to ISO 8601 duration (e.g. 75 -> "PT1H15M") for schema.org Recipe.
 */
export function minutesToISODuration(minutes: number | null | undefined): string | undefined {
  if (!minutes || minutes <= 0) return undefined;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h && m) return `PT${h}H${m}M`;
  if (h) return `PT${h}H`;
  return `PT${m}M`;
}

export function formatDuration(minutes: number | null | undefined, locale: "he" | "en"): string {
  if (!minutes || minutes <= 0) return "—";
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (locale === "he") {
    if (h && m) return `${h} שע׳ ${m} דק׳`;
    if (h) return `${h} שע׳`;
    return `${m} דק׳`;
  }
  if (h && m) return `${h}h ${m}m`;
  if (h) return `${h}h`;
  return `${m} min`;
}
