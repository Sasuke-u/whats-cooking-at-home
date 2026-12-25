import { RECIPES } from '../lib/recipeMatch';
import type { Recipe } from '../types/recipe';

export type PopularDish = Pick<
  Recipe,
  'id' | 'tenglishName' | 'englishName' | 'type' | 'timeMinutes' | 'difficulty' | 'image'
>;

export const HERO_DISH_PHOTO: string | undefined = undefined;

const POPULAR_IDS = [
  'gutti-vankaya-kura',
  'kodi-vepudu',
  'pesarattu',
  'guddu-pulusu',
  'gongura-mutton',
  'pappu-charu',
  'royyala-iguru',
] as const;

export const POPULAR_DISHES: PopularDish[] = POPULAR_IDS.map((id) => {
  const recipe = RECIPES.find((item) => item.id === id);
  if (!recipe) {
    throw new Error(`Popular dish "${id}" not found in recipes.json`);
  }
  return {
    id: recipe.id,
    tenglishName: recipe.tenglishName,
    englishName: recipe.englishName,
    type: recipe.type,
    timeMinutes: recipe.timeMinutes,
    difficulty: recipe.difficulty,
    image: recipe.image,
  };
});
