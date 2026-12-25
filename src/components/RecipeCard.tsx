import { Link } from 'react-router-dom';
import { useFavourites } from '../context/FavouritesContext';
import { isStapleIngredient } from '../lib/recipeMatch';
import type { MatchedRecipe } from '../types/recipe';
import { DietMark } from './DietMark';
import { DishPhotoSlot } from './DishPhotoSlot';

interface RecipeCardProps {
  recipe: MatchedRecipe;
}

export function RecipeCard({ recipe }: RecipeCardProps) {
  const { isFavourite, toggleFavourite } = useFavourites();
  const saved = isFavourite(recipe.id);

  // Show missing main ingredients first so the card highlights what's actually needed.
  const missingMain = recipe.missingIngredients.filter((item) => !isStapleIngredient(item));
  const missingToShow = missingMain.length > 0 ? missingMain : recipe.missingIngredients;
  const visibleMissingNames = missingToShow.slice(0, 3).map((item) => item.name);
  const extraMissingCount = Math.max(0, missingToShow.length - visibleMissingNames.length);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border-2 border-brown/12 bg-cream text-brown transition-all duration-300 hover:-translate-y-1 hover:border-brown hover:bg-turmeric hover:shadow-[0_22px_42px_-22px_rgba(43,26,18,0.38)]">
      {/* Save to Favourites button */}
      <button
        type="button"
        onClick={() => toggleFavourite(recipe.id)}
        aria-pressed={saved}
        aria-label={
          saved
            ? `Remove ${recipe.tenglishName} from favourites`
            : `Save ${recipe.tenglishName} to favourites`
        }
        className={`absolute top-3.5 right-3.5 z-10 grid h-10 w-10 cursor-pointer place-items-center rounded-full border-2 transition-colors ${
          saved
            ? 'border-chilli bg-chilli text-cream'
            : 'border-brown/15 bg-cream/95 text-brown hover:border-chilli hover:text-chilli'
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill={saved ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 20.5s-7-4.5-9.2-8.7C1 8.5 3 5 6.8 5c2 0 3.7 1.1 5.2 2.8C13.5 6.1 15.2 5 17.2 5 21 5 23 8.5 21.2 11.8 19 16 12 20.5 12 20.5Z" />
        </svg>
      </button>

      <Link
        to={`/recipe/${recipe.id}`}
        className="flex h-full flex-col text-inherit no-underline"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <DishPhotoSlot
            src={recipe.image}
            alt={`${recipe.tenglishName} — ${recipe.englishName}`}
            tone="cream"
            className="transition-transform duration-500 group-hover:scale-105"
          />
          <span
            className={`absolute top-3.5 left-3.5 inline-flex items-center rounded-full px-3 py-1.5 text-xs font-medium shadow-sm ${
              recipe.matchPercent === 100
                ? 'bg-chilli text-cream'
                : 'bg-cream text-brown'
            }`}
          >
            {recipe.matchPercent}% match
          </span>
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 text-xs text-brown/75 group-hover:text-brown">
            <DietMark type={recipe.type} size="sm" showLabel />
            <span className="font-normal">
              {recipe.timeMinutes} mins &middot; {recipe.difficulty}
            </span>
          </div>

          <h2 className="mt-3 font-heading text-2xl font-bold leading-snug text-brown">
            {recipe.tenglishName}
          </h2>
          <p className="mt-1 text-sm font-normal text-[var(--ink-brown-muted)] group-hover:text-brown/85">
            {recipe.englishName}
          </p>

          {/* Match bar */}
          <div className="mt-4">
            <div className="h-2 w-full overflow-hidden rounded-full bg-brown/12 group-hover:bg-cream/65">
              <div
                className="h-full rounded-full bg-chilli transition-all duration-300"
                style={{ width: `${recipe.matchPercent}%` }}
              />
            </div>
            <p className="mt-1.5 text-xs font-normal text-brown/75 group-hover:text-brown">
              {recipe.matchedMainCount}/{recipe.totalMainCount} main ingredients ready
            </p>
          </div>

          {/* Missing items summary */}
          <div className="mt-auto border-t border-brown/12 pt-3.5 text-xs group-hover:border-brown/20">
            {missingToShow.length === 0 ? (
              <p className="font-medium text-chilli group-hover:text-brown">
                All ingredients ready to cook!
              </p>
            ) : (
              <p className="line-clamp-2 leading-relaxed text-brown/80 group-hover:text-brown">
                <span className="font-medium">Missing ({missingToShow.length}):</span>{' '}
                {visibleMissingNames.join(', ')}
                {extraMissingCount > 0 ? ` +${extraMissingCount} more` : ''}
              </p>
            )}
          </div>
        </div>
      </Link>
    </article>
  );
}
