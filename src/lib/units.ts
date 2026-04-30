/**
 * Metric ⇄ Imperial conversion for cooking quantities.
 * Canonical storage is metric. Imperial values are computed.
 */

export type Unit =
  // Metric volume
  | "ml"
  | "l"
  // Metric mass
  | "g"
  | "kg"
  // Imperial volume
  | "tsp"
  | "tbsp"
  | "cup"
  | "fl-oz"
  // Imperial mass
  | "oz"
  | "lb"
  // Counts / generic
  | "piece"
  | "pinch"
  | "to-taste";

export type System = "metric" | "imperial";

const ML_PER: Partial<Record<Unit, number>> = {
  ml: 1,
  l: 1000,
  tsp: 5,
  tbsp: 15,
  cup: 240,
  "fl-oz": 29.5735,
};

const G_PER: Partial<Record<Unit, number>> = {
  g: 1,
  kg: 1000,
  oz: 28.3495,
  lb: 453.592,
};

export function isVolume(unit: Unit): boolean {
  return unit in ML_PER;
}
export function isMass(unit: Unit): boolean {
  return unit in G_PER;
}

const VOLUME_DISPLAY: Record<System, Unit[]> = {
  metric: ["ml", "l"],
  imperial: ["tsp", "tbsp", "cup", "fl-oz"],
};

const MASS_DISPLAY: Record<System, Unit[]> = {
  metric: ["g", "kg"],
  imperial: ["oz", "lb"],
};

export function convertQuantity(
  amount: number,
  unit: Unit,
  target: System,
): { amount: number; unit: Unit } {
  if (isVolume(unit)) {
    const ml = amount * (ML_PER[unit] ?? 1);
    if (target === "metric") {
      return ml >= 1000
        ? { amount: round(ml / 1000, 2), unit: "l" }
        : { amount: round(ml, 0), unit: "ml" };
    }
    if (ml >= 240) return { amount: round(ml / 240, 2), unit: "cup" };
    if (ml >= 15) return { amount: round(ml / 15, 1), unit: "tbsp" };
    return { amount: round(ml / 5, 1), unit: "tsp" };
  }
  if (isMass(unit)) {
    const g = amount * (G_PER[unit] ?? 1);
    if (target === "metric") {
      return g >= 1000
        ? { amount: round(g / 1000, 2), unit: "kg" }
        : { amount: round(g, 0), unit: "g" };
    }
    if (g >= 453.592) return { amount: round(g / 453.592, 2), unit: "lb" };
    return { amount: round(g / 28.3495, 1), unit: "oz" };
  }
  return { amount, unit };
}

function round(n: number, digits: number): number {
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

const UNIT_LABELS: Record<Unit, { he: string; en: string }> = {
  ml: { he: "מ״ל", en: "ml" },
  l: { he: "ליטר", en: "L" },
  g: { he: "גרם", en: "g" },
  kg: { he: 'ק״ג', en: "kg" },
  tsp: { he: "כפית", en: "tsp" },
  tbsp: { he: "כף", en: "tbsp" },
  cup: { he: "כוס", en: "cup" },
  "fl-oz": { he: "אונקיה נוזל", en: "fl oz" },
  oz: { he: "אונקיה", en: "oz" },
  lb: { he: "ליברה", en: "lb" },
  piece: { he: "יח׳", en: "pc" },
  pinch: { he: "קמצוץ", en: "pinch" },
  "to-taste": { he: "לפי הטעם", en: "to taste" },
};

export function unitLabel(unit: Unit, locale: "he" | "en"): string {
  return UNIT_LABELS[unit][locale];
}

export function formatQuantity(
  amount: number | null,
  unit: Unit,
  locale: "he" | "en",
): string {
  if (amount == null || unit === "to-taste") return UNIT_LABELS["to-taste"][locale];
  const a = Number.isInteger(amount) ? amount.toString() : amount.toFixed(2).replace(/\.?0+$/, "");
  return `${a} ${unitLabel(unit, locale)}`.trim();
}

// Suppress unused-warn for display arrays (kept as canonical map for future UI use).
void VOLUME_DISPLAY;
void MASS_DISPLAY;
