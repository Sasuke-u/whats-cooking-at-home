import { DEFAULT_STAPLE_IDS } from '../data/ingredients';
import recipesData from '../data/recipes.json';
import type {
  Difficulty,
  DishType,
  MatchedRecipe,
  Recipe,
  RecipeIngredient,
  TimeFilter,
} from '../types/recipe';

export const RECIPES: Recipe[] = recipesData as Recipe[];

const STAPLE_ID_SET = new Set<string>(DEFAULT_STAPLE_IDS);

export function isStapleIngredient(ingredient: RecipeIngredient): boolean {
  return Boolean(ingredient.staple) || STAPLE_ID_SET.has(ingredient.id);
}

export interface RecipeFilterOptions {
  /** Matches both Tenglish name and English name (case-insensitive). */
  query?: string;
  type?: DishType | 'all';
  time?: TimeFilter;
  difficulty?: Difficulty | 'all';
}

export function getRecipeById(id: string): Recipe | undefined {
  return RECIPES.find((recipe) => recipe.id === id);
}

/**
 * Scores and sorts recipes against the selected ingredient IDs.
 * Match % is calculated strictly from main (non-staple) ingredients so
 * pre-selected staples (salt, chilli powder, turmeric, oil) never inflate the score.
 * Sorted by highest match %, then fewest missing main items, fewest total missing,
 * and shortest cook time.
 */
export function matchRecipes(
  recipes: Recipe[],
  selectedIngredientIds: Iterable<string>,
): MatchedRecipe[] {
  const selected = new Set(selectedIngredientIds);

  return recipes
    .map((recipe) => {
      const matchedIngredients = recipe.ingredients.filter((item) => selected.has(item.id));
      const missingIngredients = recipe.ingredients.filter((item) => !selected.has(item.id));

      const mainIngredients = recipe.ingredients.filter((item) => !isStapleIngredient(item));
      const matchedMainCount = mainIngredients.filter((item) => selected.has(item.id)).length;
      const totalMainCount = mainIngredients.length;
      const missingMainCount = totalMainCount - matchedMainCount;

      const matchPercent =
        totalMainCount === 0 ? 100 : Math.round((matchedMainCount / totalMainCount) * 100);

      return {
        ...recipe,
        matchPercent,
        matchedIngredients,
        missingIngredients,
        matchedMainCount,
        totalMainCount,
        missingMainCount,
        totalIngredients: recipe.ingredients.length,
      };
    })
    .sort((a, b) => {
      if (b.matchPercent !== a.matchPercent) return b.matchPercent - a.matchPercent;
      if (a.missingMainCount !== b.missingMainCount) return a.missingMainCount - b.missingMainCount;
      if (a.missingIngredients.length !== b.missingIngredients.length) {
        return a.missingIngredients.length - b.missingIngredients.length;
      }
      return a.timeMinutes - b.timeMinutes;
    });
}

function matchesTimeFilter(timeMinutes: number, filter: TimeFilter): boolean {
  switch (filter) {
    case 'under-25':
      return timeMinutes < 25;
    case '25-45':
      return timeMinutes >= 25 && timeMinutes <= 45;
    case 'over-45':
      return timeMinutes > 45;
    case 'all':
    default:
      return true;
  }
}

/**
 * Filters already-matched recipes by search text (Tenglish OR English name),
 * dietary type, cooking time bucket, and difficulty.
 */
export function filterRecipes<T extends Recipe>(
  recipes: T[],
  options: RecipeFilterOptions,
): T[] {
  const normalizedQuery = (options.query ?? '').trim().toLowerCase();
  const type = options.type ?? 'all';
  const time = options.time ?? 'all';
  const difficulty = options.difficulty ?? 'all';

  return recipes.filter((recipe) => {
    if (type !== 'all' && recipe.type !== type) return false;
    if (difficulty !== 'all' && recipe.difficulty !== difficulty) return false;
    if (!matchesTimeFilter(recipe.timeMinutes, time)) return false;

    if (normalizedQuery.length > 0) {
      const inTenglish = recipe.tenglishName.toLowerCase().includes(normalizedQuery);
      const inEnglish = recipe.englishName.toLowerCase().includes(normalizedQuery);
      if (!inTenglish && !inEnglish) return false;
    }

    return true;
  });
}

/** Quick helper to compute matched/missing items for a single recipe detail page. */
export function matchSingleRecipe(
  recipe: Recipe,
  selectedIngredientIds: Iterable<string>,
): MatchedRecipe {
  return matchRecipes([recipe], selectedIngredientIds)[0];
}
