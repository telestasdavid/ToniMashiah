import author from "./author";
import recipe from "./recipe";
import category from "./category";
import productRecommendation from "./productRecommendation";
import leadMagnet from "./leadMagnet";
import siteSettings from "./siteSettings";
import post from "./post";
import {
  ingredientGroup,
  ingredient,
  step,
  nutrition,
  equipment,
  localeString,
  localeText,
  localePortableText,
} from "./objects";

export const schemaTypes = [
  // Documents
  recipe,
  author,
  category,
  productRecommendation,
  leadMagnet,
  siteSettings,
  post,
  // Reusable objects
  ingredientGroup,
  ingredient,
  step,
  nutrition,
  equipment,
  localeString,
  localeText,
  localePortableText,
];
