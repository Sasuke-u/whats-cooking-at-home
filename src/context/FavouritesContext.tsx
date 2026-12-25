import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { RECIPES } from '../lib/recipeMatch';

const STORAGE_KEY = 'wcah_favourites';
const VALID_RECIPE_IDS = new Set(RECIPES.map((recipe) => recipe.id));

function loadInitialFavourites(): Set<string> {
  if (typeof window === 'undefined') return new Set();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(parsed.filter((id): id is string => typeof id === 'string' && VALID_RECIPE_IDS.has(id)));
  } catch {
    return new Set();
  }
}

interface FavouritesContextValue {
  favouriteIds: Set<string>;
  count: number;
  isFavourite: (id: string) => boolean;
  toggleFavourite: (id: string) => void;
}

const FavouritesContext = createContext<FavouritesContextValue | null>(null);

export function FavouritesProvider({ children }: { children: ReactNode }) {
  const [favouriteIds, setFavouriteIds] = useState<Set<string>>(loadInitialFavourites);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...favouriteIds]));
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [favouriteIds]);

  const toggleFavourite = useCallback((id: string) => {
    if (!VALID_RECIPE_IDS.has(id)) return;
    setFavouriteIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const isFavourite = useCallback((id: string) => favouriteIds.has(id), [favouriteIds]);

  const value = useMemo<FavouritesContextValue>(
    () => ({
      favouriteIds,
      count: favouriteIds.size,
      isFavourite,
      toggleFavourite,
    }),
    [favouriteIds, isFavourite, toggleFavourite],
  );

  return <FavouritesContext.Provider value={value}>{children}</FavouritesContext.Provider>;
}

export function useFavourites(): FavouritesContextValue {
  const context = useContext(FavouritesContext);
  if (!context) {
    throw new Error('useFavourites must be used inside a FavouritesProvider');
  }
  return context;
}
