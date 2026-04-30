import type { Unit } from "./units";

export type Locale = "he" | "en";

export type LocalizedString = Partial<Record<Locale, string>>;
export type LocalizedRichText = Partial<Record<Locale, unknown[]>>; // Portable Text

export interface Author {
  _id: string;
  name: LocalizedString;
  slug: string;
  bio: LocalizedRichText;
  avatar?: { url: string; alt?: string };
  socials?: { instagram?: string; youtube?: string; facebook?: string };
}

export type Dietary =
  | "parve"
  | "dairy"
  | "meat"
  | "vegan"
  | "vegetarian"
  | "gluten-free"
  | "passover";

export type Cuisine =
  | "israeli"
  | "iraqi-jewish"
  | "egyptian-jewish"
  | "mediterranean"
  | "american-classic"
  | "european";

export type MealType = "breakfast" | "lunch" | "dinner" | "dessert" | "snack" | "holiday-table";

export type Course =
  | "cakes"
  | "cookies"
  | "breads"
  | "pies-tarts"
  | "savory-pastry"
  | "mains"
  | "sides"
  | "salads"
  | "soups"
  | "sauces";

export type Occasion =
  | "shabbat"
  | "rosh-hashanah"
  | "passover"
  | "hanukkah"
  | "purim"
  | "weeknight"
  | "kids-friendly"
  | "entertaining";

export interface Ingredient {
  _key: string;
  amount: number | null;
  unit: Unit;
  name: LocalizedString;
  note?: LocalizedString;
}

export interface IngredientGroup {
  _key: string;
  heading?: LocalizedString;
  items: Ingredient[];
}

export interface Step {
  _key: string;
  text: LocalizedRichText;
  image?: { url: string; alt: LocalizedString };
  videoClipId?: string;
}

export interface NutritionFacts {
  calories?: number;
  carbohydrateContent?: number;
  proteinContent?: number;
  fatContent?: number;
  saturatedFatContent?: number;
  fiberContent?: number;
  sugarContent?: number;
  sodiumContent?: number;
  servingSize?: string;
}

export interface AggregateRating {
  ratingValue: number; // 1..5
  reviewCount: number;
}

export interface RecipeEquipment {
  _key: string;
  name: LocalizedString;
  affiliateUrl?: string;
  retailer?: "amazon" | "ksp" | "zap" | "shufersal" | "other";
}

export interface Recipe {
  _id: string;
  slug: string;
  title: LocalizedString;
  excerpt: LocalizedString;
  intro: LocalizedRichText;
  heroImage: { url: string; alt: LocalizedString; width: number; height: number };
  videoMuxId?: string;
  publishedAt: string;
  lastTestedAt?: string;
  prepMinutes?: number;
  cookMinutes?: number;
  totalMinutes?: number;
  servings: number;
  yieldText?: LocalizedString;
  cuisine: Cuisine[];
  mealType: MealType[];
  course: Course[];
  occasion: Occasion[];
  dietary: Dietary[];
  keywords: LocalizedString;
  ingredientGroups: IngredientGroup[];
  steps: Step[];
  notes?: LocalizedRichText;
  equipment?: RecipeEquipment[];
  nutrition?: NutritionFacts;
  rating?: AggregateRating;
  author: Author;
}

export interface CategoryDefinition {
  axis: "meal" | "course" | "diet" | "cuisine" | "occasion";
  value: string;
  label: LocalizedString;
  description: LocalizedRichText;
}
