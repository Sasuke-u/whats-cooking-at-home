export type DishType = 'veg' | 'egg' | 'non-veg';
export type Difficulty = 'Easy' | 'Medium' | 'Hard';
export type TimeFilter = 'all' | 'under-25' | '25-45' | 'over-45';

export interface RecipeIngredient {
  /** Normalized canonical ingredient key used for fridge matching. */
  id: string;
  /** English display name shown on the recipe page and shopping list. */
  name: string;
  /** Human-readable quantity, e.g. "2 medium" or "1 tsp". */
  quantity: string;
  /** True for the four pre-selected staples (salt, chilli powder, turmeric, oil). */
  staple?: boolean;
}

export interface Recipe {
  id: string;
  tenglishName: string;
  englishName: string;
  type: DishType;
  ingredients: RecipeIngredient[];
  steps: string[];
  timeMinutes: number;
  difficulty: Difficulty;
  /** Leave empty until a photo is added to `public/images/dishes/<id>.jpg`. */
  image: string;
}

export type IngredientCategory =
  | 'staples'
  | 'vegetables'
  | 'greens'
  | 'proteins'
  | 'grains-lentils'
  | 'spices-aromatics'
  | 'dairy-pantry';

export interface FridgeIngredient {
  id: string;
  name: string;
  category: IngredientCategory;
  preselected?: boolean;
}

export interface MatchedRecipe extends Recipe {
  /** Percentage of main (non-staple) ingredients currently selected. */
  matchPercent: number;
  matchedIngredients: RecipeIngredient[];
  missingIngredients: RecipeIngredient[];
  matchedMainCount: number;
  totalMainCount: number;
  missingMainCount: number;
  totalIngredients: number;
}
