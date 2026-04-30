import type { LocalizedString } from "@/lib/types";

export type Axis = "meal" | "course" | "diet" | "cuisine" | "occasion";

export interface CategoryNode {
  axis: Axis;
  value: string;
  label: LocalizedString;
  shortDescription: LocalizedString;
  emoji: string;
}

export const CATEGORIES: CategoryNode[] = [
  // Meal
  { axis: "meal", value: "breakfast", label: { he: "ארוחת בוקר", en: "Breakfast" }, shortDescription: { he: "מתכונים לבוקר טוב", en: "Recipes for a good morning" }, emoji: "🍳" },
  { axis: "meal", value: "dinner", label: { he: "ארוחת ערב", en: "Dinner" }, shortDescription: { he: "ארוחות חמות לערב", en: "Warm evening meals" }, emoji: "🍽️" },
  { axis: "meal", value: "dessert", label: { he: "קינוחים", en: "Desserts" }, shortDescription: { he: "המתוקים שאוכלים בעמידה במטבח", en: "Sweets you sneak standing in the kitchen" }, emoji: "🍰" },
  { axis: "meal", value: "snack", label: { he: "נשנושים", en: "Snacks" }, shortDescription: { he: "נשנושים מהירים", en: "Quick snacks" }, emoji: "🍪" },
  { axis: "meal", value: "holiday-table", label: { he: "שולחן חג", en: "Holiday Table" }, shortDescription: { he: "ארוחות חג שלמות", en: "Full holiday menus" }, emoji: "🕎" },

  // Course
  { axis: "course", value: "cookies", label: { he: "עוגיות", en: "Cookies" }, shortDescription: { he: "המומחיות של הבית", en: "The house specialty" }, emoji: "🍪" },
  { axis: "course", value: "cakes", label: { he: "עוגות", en: "Cakes" }, shortDescription: { he: "מקלאסיות עד מודרניות", en: "Classic to modern" }, emoji: "🎂" },
  { axis: "course", value: "breads", label: { he: "לחמים ובצקי שמרים", en: "Breads & Yeast" }, shortDescription: { he: "מבצק חלות ועד פוקאצ׳ה", en: "From challah to focaccia" }, emoji: "🥖" },
  { axis: "course", value: "pies-tarts", label: { he: "פאים וטארטים", en: "Pies & Tarts" }, shortDescription: { he: "כל מה שיש בו קלתית", en: "Anything in a crust" }, emoji: "🥧" },
  { axis: "course", value: "savory-pastry", label: { he: "מאפים מלוחים", en: "Savory Pastry" }, shortDescription: { he: "בורקסים, פיתות, רולים", en: "Borekas, pita, rolls" }, emoji: "🥐" },
  { axis: "course", value: "mains", label: { he: "מנות עיקריות", en: "Mains" }, shortDescription: { he: "המרכז של הצלחת", en: "The center of the plate" }, emoji: "🍗" },

  // Dietary
  { axis: "diet", value: "parve", label: { he: "פרווה", en: "Parve" }, shortDescription: { he: "ללא חלב וללא בשר", en: "Neither dairy nor meat" }, emoji: "🌿" },
  { axis: "diet", value: "dairy", label: { he: "חלבי", en: "Dairy" }, shortDescription: { he: "מתכונים חלביים", en: "Dairy recipes" }, emoji: "🧀" },
  { axis: "diet", value: "meat", label: { he: "בשרי", en: "Meat" }, shortDescription: { he: "מתכוני בשר", en: "Meat recipes" }, emoji: "🥩" },
  { axis: "diet", value: "vegan", label: { he: "טבעוני", en: "Vegan" }, shortDescription: { he: "ללא מוצרים מהחי", en: "No animal products" }, emoji: "🌱" },
  { axis: "diet", value: "gluten-free", label: { he: "ללא גלוטן", en: "Gluten-free" }, shortDescription: { he: "ללא חיטה", en: "No wheat" }, emoji: "🌾" },
  { axis: "diet", value: "passover", label: { he: "כשר לפסח", en: "Passover-kosher" }, shortDescription: { he: "ללא חמץ", en: "Chametz-free" }, emoji: "✡️" },

  // Cuisine
  { axis: "cuisine", value: "israeli", label: { he: "ישראלי", en: "Israeli" }, shortDescription: { he: "מטבח ישראלי", en: "Israeli kitchen" }, emoji: "🇮🇱" },
  { axis: "cuisine", value: "iraqi-jewish", label: { he: "עיראקי", en: "Iraqi-Jewish" }, shortDescription: { he: "מורשת עיראקית", en: "Iraqi heritage" }, emoji: "🍲" },
  { axis: "cuisine", value: "egyptian-jewish", label: { he: "מצרי", en: "Egyptian-Jewish" }, shortDescription: { he: "מורשת מצרית", en: "Egyptian heritage" }, emoji: "🥣" },
  { axis: "cuisine", value: "mediterranean", label: { he: "ים-תיכוני", en: "Mediterranean" }, shortDescription: { he: "טעמים של הים-תיכון", en: "Med flavors" }, emoji: "🫒" },

  // Occasion
  { axis: "occasion", value: "shabbat", label: { he: "שבת", en: "Shabbat" }, shortDescription: { he: "שולחן שבת", en: "The Shabbat table" }, emoji: "🕯️" },
  { axis: "occasion", value: "rosh-hashanah", label: { he: "ראש השנה", en: "Rosh Hashanah" }, shortDescription: { he: "ראש השנה מתוק", en: "A sweet new year" }, emoji: "🍎" },
  { axis: "occasion", value: "passover", label: { he: "פסח", en: "Passover" }, shortDescription: { he: "סדר פסח", en: "Seder night" }, emoji: "🍷" },
  { axis: "occasion", value: "weeknight", label: { he: "ארוחה מהירה", en: "Weeknight" }, shortDescription: { he: "מהיר בשבוע", en: "Quick weeknights" }, emoji: "⚡" },
  { axis: "occasion", value: "kids-friendly", label: { he: "ידידותי לילדים", en: "Kid-friendly" }, shortDescription: { he: "כל הילדים אוכלים", en: "Kids actually eat it" }, emoji: "🧒" },
];

export function findCategory(axis: Axis, value: string): CategoryNode | undefined {
  return CATEGORIES.find((c) => c.axis === axis && c.value === value);
}

export function categoriesByAxis(axis: Axis): CategoryNode[] {
  return CATEGORIES.filter((c) => c.axis === axis);
}
