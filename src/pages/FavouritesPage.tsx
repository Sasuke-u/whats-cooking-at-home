import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { RecipeCard } from '../components/RecipeCard';
import { useFavourites } from '../context/FavouritesContext';
import { useFridge } from '../context/FridgeContext';
import { RECIPES, matchRecipes } from '../lib/recipeMatch';

export function FavouritesPage() {
  const { favouriteIds } = useFavourites();
  const { selectedIds } = useFridge();

  const savedRecipes = useMemo(
    () => matchRecipes(RECIPES, selectedIds).filter((recipe) => favouriteIds.has(recipe.id)),
    [selectedIds, favouriteIds],
  );

  return (
    <section className="bg-cream py-10 sm:py-16">
      <div className="container-page">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-block rounded-full bg-turmeric px-4 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-brown">
              {savedRecipes.length} Saved
            </span>
            <h1 className="mt-4 text-4xl font-bold text-brown sm:text-5xl lg:text-6xl">
              Favourites
            </h1>
            <p className="mt-3 max-w-2xl text-base font-normal text-[var(--ink-brown-muted)] sm:text-lg">
              Your saved Telugu recipes stay right here in your browser — no login required.
            </p>
          </div>

          <Link to="/results" className="btn-outline shrink-0 self-start no-underline md:self-auto">
            Browse Recipes
          </Link>
        </div>

        {savedRecipes.length === 0 ? (
          <div className="mt-10 rounded-[2.25rem] border-2 border-dashed border-brown/20 bg-cream px-6 py-16 text-center">
            <div
              aria-hidden="true"
              className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-turmeric/40 text-chilli"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-8 w-8"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 20.5s-7-4.5-9.2-8.7C1 8.5 3 5 6.8 5c2 0 3.7 1.1 5.2 2.8C13.5 6.1 15.2 5 17.2 5 21 5 23 8.5 21.2 11.8 19 16 12 20.5 12 20.5Z" />
              </svg>
            </div>
            <h2 className="mt-5 font-heading text-2xl font-bold text-brown sm:text-3xl">
              No favourites saved yet
            </h2>
            <p className="mx-auto mt-3 max-w-md text-base font-normal text-[var(--ink-brown-muted)]">
              Tap the heart on any dish card or recipe page to keep your go-to Telugu recipes handy
              for next time.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link to="/fridge" className="btn-primary no-underline">
                Open the Fridge
              </Link>
              <Link to="/results" className="btn-outline no-underline">
                Browse Recipes
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {savedRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
