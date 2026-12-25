import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CurveDivider } from '../components/CurveDivider';
import { DietMark } from '../components/DietMark';
import { DishPhotoSlot } from '../components/DishPhotoSlot';
import { TiltPanel } from '../components/TiltPanel';
import { useFavourites } from '../context/FavouritesContext';
import { useFridge } from '../context/FridgeContext';
import { getRecipeById, isStapleIngredient, matchSingleRecipe } from '../lib/recipeMatch';

export function RecipePage() {
  const { id } = useParams();
  const { selectedIds } = useFridge();
  const { isFavourite, toggleFavourite } = useFavourites();

  const recipe = id ? getRecipeById(id) : undefined;
  const matched = useMemo(
    () => (recipe ? matchSingleRecipe(recipe, selectedIds) : undefined),
    [recipe, selectedIds],
  );

  if (!recipe || !matched) {
    return (
      <section className="bg-cream py-20 sm:py-28">
        <div className="container-page max-w-2xl">
          <span className="inline-block rounded-full bg-turmeric px-4 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-brown">
            Not Found
          </span>
          <h1 className="mt-5 text-4xl font-bold text-brown sm:text-5xl">
            We couldn&apos;t find that recipe
          </h1>
          <p className="mt-4 text-base font-normal text-[var(--ink-brown-muted)] sm:text-lg">
            It may have been renamed or removed. Browse all 30 Telugu home-style dishes instead.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/results" className="btn-primary no-underline">
              Browse Recipes
            </Link>
            <Link to="/fridge" className="btn-outline no-underline">
              Open the Fridge
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const saved = isFavourite(recipe.id);
  const missingItems = matched.missingIngredients;

  const whatsappText = [
    `Shopping list for ${recipe.tenglishName} (${recipe.englishName})`,
    '',
    ...missingItems.map((item) => `- ${item.name} (${item.quantity})`),
  ].join('\n');
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(whatsappText)}`;

  return (
    <>
      {/* Hero section */}
      <section className="bg-cream pt-8 pb-12 sm:pt-12 sm:pb-16">
        <div className="container-page">
          <Link
            to="/results"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-brown/80 no-underline transition-colors hover:text-chilli"
          >
            <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M13 8H3M7 4L3 8l4 4" />
            </svg>
            Back to Recipes
          </Link>

          <div className="mt-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center rounded-full border border-brown/15 bg-cream px-3 py-1.5 text-brown">
                  <DietMark type={recipe.type} size="sm" showLabel />
                </span>
                <span className="rounded-full bg-turmeric px-3.5 py-1.5 text-xs font-medium text-brown">
                  {matched.matchPercent}% match ({matched.matchedMainCount}/{matched.totalMainCount} main)
                </span>
              </div>

              <h1 className="mt-5 text-4xl font-bold leading-[1.06] text-brown sm:text-5xl lg:text-6xl">
                {recipe.tenglishName}
              </h1>
              <p className="mt-2 text-lg font-normal text-[var(--ink-brown-muted)] sm:text-xl">
                {recipe.englishName}
              </p>

              <div className="mt-6 flex flex-wrap gap-3 text-sm font-medium text-brown">
                <span className="rounded-full border border-brown/15 px-4 py-2">
                  {recipe.timeMinutes} mins
                </span>
                <span className="rounded-full border border-brown/15 px-4 py-2">
                  {recipe.difficulty}
                </span>
                <span className="rounded-full border border-brown/15 px-4 py-2">
                  {recipe.ingredients.length} ingredients
                </span>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => toggleFavourite(recipe.id)}
                  aria-pressed={saved}
                  className={saved ? 'btn-primary' : 'btn-outline'}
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
                  {saved ? 'Saved to Favourites' : 'Save to Favourites'}
                </button>
                <Link to="/fridge" className="btn-outline no-underline">
                  Update Fridge
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[2.25rem] border-2 border-brown/15 shadow-[0_24px_50px_-26px_rgba(43,26,18,0.4)]">
                <DishPhotoSlot
                  src={recipe.image}
                  alt={`${recipe.tenglishName} — ${recipe.englishName}`}
                  label="Photo Slot"
                  tone="turmeric"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CurveDivider topColor="#FFF6E5" bottomColor="#F2A900" />

      {/* Ingredients + Shopping List */}
      <section className="bg-turmeric py-12 sm:py-16">
        <TiltPanel className="container-page">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Full Ingredients */}
          <div className="rounded-[2rem] border-2 border-brown/12 bg-cream p-6 sm:p-8 lg:col-span-7">
            <h2 className="text-2xl font-bold text-brown sm:text-3xl">
              Ingredients
            </h2>
            <p className="mt-2 text-sm font-normal text-[var(--ink-brown-muted)]">
              Quantities for a standard home-style batch (3–4 servings).
            </p>

            <ul className="mt-6 divide-y divide-brown/10">
              {recipe.ingredients.map((item) => {
                const haveIt = selectedIds.has(item.id);
                const staple = isStapleIngredient(item);
                return (
                  <li
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm sm:text-base"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-medium ${
                          haveIt
                            ? 'bg-turmeric text-brown'
                            : 'border border-brown/25 bg-cream text-brown/45'
                        }`}
                      >
                        {haveIt ? '✓' : '·'}
                      </span>
                      <span className="font-normal text-brown">
                        {item.name}
                        {staple && (
                          <span className="ml-2 rounded-full bg-brown/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-brown/75">
                            Staple
                          </span>
                        )}
                      </span>
                    </div>
                    <span className="text-sm font-medium text-brown/75">{item.quantity}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Shopping List of Missing Items */}
          <aside className="flex flex-col rounded-[2rem] border-2 border-brown bg-cream p-6 sm:p-8 lg:col-span-5">
            <h2 className="text-2xl font-bold text-brown sm:text-3xl">
              Shopping List
            </h2>
            <p className="mt-2 text-sm font-normal text-[var(--ink-brown-muted)]">
              {missingItems.length === 0
                ? 'Everything needed for this dish is already in your fridge.'
                : `${missingItems.length} missing ${missingItems.length === 1 ? 'item' : 'items'} based on your fridge selection.`}
            </p>

            {missingItems.length === 0 ? (
              <div className="mt-6 rounded-2xl bg-turmeric/35 p-5 text-sm font-medium text-brown">
                You&apos;re all set — start cooking {recipe.tenglishName}!
              </div>
            ) : (
              <>
                <ul className="mt-5 space-y-2.5">
                  {missingItems.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-brown/12 bg-cream px-4 py-3 text-sm"
                    >
                      <span className="font-normal text-brown">{item.name}</span>
                      <span className="shrink-0 text-xs font-medium text-brown/70">
                        {item.quantity}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-6 w-full no-underline"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5Z" />
                  </svg>
                  Share List on WhatsApp
                </a>
              </>
            )}
          </aside>
          </div>
        </TiltPanel>
      </section>

      <CurveDivider topColor="#F2A900" bottomColor="#FFF6E5" flip />

      {/* Cooking Steps */}
      <section className="bg-cream py-12 sm:py-16">
        <TiltPanel className="container-page max-w-4xl">
          <span className="inline-block rounded-full bg-turmeric/35 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-brown">
            Step by Step
          </span>
          <h2 className="mt-4 text-3xl font-bold text-brown sm:text-4xl">
            How to Cook {recipe.tenglishName}
          </h2>

          <ol className="mt-8 space-y-4">
            {recipe.steps.map((step, idx) => (
              <li
                key={idx}
                className="flex items-start gap-4 rounded-[1.75rem] border-2 border-brown/12 bg-cream p-5 sm:gap-5 sm:p-6"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brown font-heading text-base font-bold text-cream">
                  {idx + 1}
                </span>
                <p className="pt-1.5 text-base font-normal leading-relaxed text-brown">
                  {step}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/results" className="btn-outline no-underline">
              Back to All Recipes
            </Link>
            <Link to="/favourites" className="btn-outline no-underline">
              View Favourites
            </Link>
          </div>
        </TiltPanel>
      </section>
    </>
  );
}
