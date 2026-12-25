import { Suspense, lazy, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FridgeErrorBoundary } from '../components/fridge/FridgeErrorBoundary';
import { IngredientList2D } from '../components/fridge/IngredientList2D';
import { useFridge } from '../context/FridgeContext';
import {
  DEFAULT_STAPLE_IDS,
  FRIDGE_INGREDIENTS,
  INGREDIENT_CATEGORY_LABELS,
  INGREDIENT_CATEGORY_ORDER,
} from '../data/ingredients';
import { shouldPrefer2DFridge } from '../lib/devicePerf';
import type { IngredientCategory } from '../types/recipe';

const LazyFridge3D = lazy(() => import('../components/fridge/Fridge3D'));

const STAPLE_SET = new Set<string>(DEFAULT_STAPLE_IDS);

/** Default curated showcase on the 3D shelves when viewing "All" with no search query. */
const FEATURED_SHELF_IDS = new Set<string>([
  'salt',
  'chilli-powder',
  'turmeric',
  'oil',
  'onion',
  'tomato',
  'brinjal',
  'green-chilli',
  'curry-leaves',
  'gongura',
  'toor-dal',
  'rice',
  'egg',
  'chicken',
  'milk',
  'yogurt',
]);

export function FridgePage() {
  const {
    selectedIds,
    mainSelectedCount,
    stapleSelectedCount,
    toggleIngredient,
    resetToStaples,
  } = useFridge();

  const [viewMode, setViewMode] = useState<'3d' | '2d'>(() =>
    shouldPrefer2DFridge() ? '2d' : '3d',
  );
  const [doorOpen, setDoorOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<IngredientCategory | 'all'>('all');
  const [webglFailed, setWebglFailed] = useState(false);

  const filteredIngredients = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    // When searching, match across all 55+ ingredients regardless of active tab.
    return FRIDGE_INGREDIENTS.filter((item) => {
      if (q.length > 0) return item.name.toLowerCase().includes(q);
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      return true;
    });
  }, [activeCategory, searchQuery]);

  const shelfItems = useMemo(() => {
    if (activeCategory === 'all' && searchQuery.trim() === '') {
      return FRIDGE_INGREDIENTS.filter((item) => FEATURED_SHELF_IDS.has(item.id));
    }
    return filteredIngredients.slice(0, 16);
  }, [activeCategory, searchQuery, filteredIngredients]);

  const selectedChips = useMemo(() => {
    return FRIDGE_INGREDIENTS.filter((item) => selectedIds.has(item.id)).sort((a, b) => {
      const aStaple = STAPLE_SET.has(a.id) ? 1 : 0;
      const bStaple = STAPLE_SET.has(b.id) ? 1 : 0;
      return aStaple - bStaple;
    });
  }, [selectedIds]);

  const canUse3D = viewMode === '3d' && !webglFailed;

  return (
    <section className="bg-cream pt-10 pb-28 sm:pt-14 sm:pb-32">
      <div className="container-page">
        {/* Header & Mode Switch */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-block rounded-full bg-turmeric px-4 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-brown">
              {FRIDGE_INGREDIENTS.length} Ingredients
            </span>
            <h1 className="mt-4 text-4xl font-bold text-brown sm:text-5xl lg:text-6xl">
              Open the Fridge
            </h1>
            <p className="mt-3 max-w-2xl text-base text-[var(--ink-brown-muted)] sm:text-lg">
              Tap the ingredients you have at home. Salt, chilli powder, turmeric, and oil are
              pre-selected — match % counts only main ingredients.
            </p>
          </div>

          <div
            role="group"
            aria-label="Fridge view mode"
            className="inline-flex shrink-0 self-start rounded-full border-2 border-brown/15 bg-cream p-1 md:self-auto"
          >
            <button
              type="button"
              onClick={() => {
                setWebglFailed(false);
                setViewMode('3d');
              }}
              aria-pressed={canUse3D}
              className={`cursor-pointer rounded-full px-5 py-2 font-heading text-sm font-medium transition-colors ${
                canUse3D ? 'bg-brown text-cream' : 'text-brown hover:bg-brown/8'
              }`}
            >
              3D Fridge
            </button>
            <button
              type="button"
              onClick={() => setViewMode('2d')}
              aria-pressed={!canUse3D}
              className={`cursor-pointer rounded-full px-5 py-2 font-heading text-sm font-medium transition-colors ${
                !canUse3D ? 'bg-brown text-cream' : 'text-brown hover:bg-brown/8'
              }`}
            >
              2D List
            </button>
          </div>
        </div>

        {/* Search + Category Group Pills */}
        <div className="mt-8 flex flex-col gap-4">
          <div className="relative max-w-md">
            <label htmlFor="ingredient-search" className="sr-only">
              Search ingredients
            </label>
            <svg
              viewBox="0 0 20 20"
              className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-brown/55"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="9" cy="9" r="6" />
              <path d="M14 14l4 4" />
            </svg>
            <input
              id="ingredient-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search ingredients (e.g. tomato, gongura, chicken)..."
              className="w-full rounded-full border-2 border-brown/20 bg-cream py-3 pr-10 pl-12 text-sm font-normal text-brown placeholder:text-brown/50 focus:border-brown focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-3 grid h-7 w-7 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-brown/10 text-xs font-medium text-brown hover:bg-brown/20"
              >
                ×
              </button>
            )}
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Ingredient groups">
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={`shrink-0 cursor-pointer rounded-full border-2 px-4 py-2 font-heading text-sm font-medium transition-colors ${
                activeCategory === 'all'
                  ? 'border-brown bg-brown text-cream'
                  : 'border-brown/15 bg-cream text-brown hover:border-brown hover:bg-turmeric/30'
              }`}
            >
              All ({FRIDGE_INGREDIENTS.length})
            </button>
            {INGREDIENT_CATEGORY_ORDER.map((category) => {
              const count = FRIDGE_INGREDIENTS.filter((item) => item.category === category).length;
              const selectedInCat = FRIDGE_INGREDIENTS.filter(
                (item) => item.category === category && selectedIds.has(item.id),
              ).length;
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`shrink-0 cursor-pointer rounded-full border-2 px-4 py-2 font-heading text-sm font-medium transition-colors ${
                    active
                      ? 'border-brown bg-turmeric text-brown'
                      : 'border-brown/15 bg-cream text-brown hover:border-brown hover:bg-turmeric/30'
                  }`}
                >
                  {INGREDIENT_CATEGORY_LABELS[category]}
                  <span className="ml-1.5 text-xs opacity-70">
                    {selectedInCat > 0 ? `${selectedInCat}/${count}` : count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Workspace: 3D Fridge + Synchronized List OR Full 2D List */}
        {canUse3D ? (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* 3D Canvas */}
            <div className="flex flex-col gap-3 lg:col-span-7">
              <div className="relative h-[500px] w-full overflow-hidden rounded-[2.25rem] border-2 border-brown/15 bg-[#FDEAC2] shadow-[0_24px_54px_-28px_rgba(43,26,18,0.42)] sm:h-[560px]">
                <FridgeErrorBoundary
                  onFallback={() => {
                    setWebglFailed(true);
                    setViewMode('2d');
                  }}
                >
                  <Suspense
                    fallback={
                      <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center text-brown">
                        <div className="h-10 w-10 animate-spin rounded-full border-4 border-brown/20 border-t-chilli" />
                        <p className="font-heading text-lg font-bold">Loading 3D Fridge...</p>
                      </div>
                    }
                  >
                    <LazyFridge3D
                      items={shelfItems}
                      selectedIds={selectedIds}
                      doorOpen={doorOpen}
                      onToggleDoor={() => setDoorOpen((prev) => !prev)}
                      onToggleIngredient={toggleIngredient}
                    />
                  </Suspense>
                </FridgeErrorBoundary>

                {/* Floating Door Toggle Button */}
                <button
                  type="button"
                  onClick={() => setDoorOpen((prev) => !prev)}
                  className="btn-primary absolute top-4 right-4 px-5 py-2.5 text-sm shadow-md"
                >
                  {doorOpen ? 'Close Door' : 'Open Door'}
                </button>
              </div>

              {/* Caption bar placed cleanly below canvas so it never overlaps the fridge */}
              <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs font-normal text-brown/75">
                <span>
                  {activeCategory === 'all' && searchQuery.trim() === ''
                    ? 'Showing 16 essentials on shelves — pick a group or search to swap items.'
                    : `Showing ${shelfItems.length} of ${filteredIngredients.length} matching items on shelves.`}
                </span>
                <span className="rounded-full bg-brown/8 px-3 py-1 text-brown">
                  Drag to rotate &middot; Click item or door
                </span>
              </div>
            </div>

            {/* Synchronized Ingredient Sidebar */}
            <div className="max-h-[580px] overflow-y-auto rounded-[2rem] border-2 border-brown/12 bg-cream p-5 lg:col-span-5">
              <IngredientList2D
                ingredients={filteredIngredients}
                selectedIds={selectedIds}
                onToggle={toggleIngredient}
                compact
              />
            </div>
          </div>
        ) : (
          <div className="mt-8">
            {webglFailed && (
              <p className="mb-5 rounded-2xl border border-brown/20 bg-turmeric/25 px-4 py-3 text-sm font-normal text-brown">
                3D view isn&apos;t available on this device, so we switched to the fast 2D list view.
              </p>
            )}
            <IngredientList2D
              ingredients={filteredIngredients}
              selectedIds={selectedIds}
              onToggle={toggleIngredient}
            />
          </div>
        )}
      </div>

      {/* Sticky Bottom Selection Tray */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-brown/15 bg-cream/96 backdrop-blur-md">
        <div className="container-page flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <p className="font-heading text-base font-bold text-brown">
                {mainSelectedCount} {mainSelectedCount === 1 ? 'ingredient' : 'ingredients'} selected
              </p>
              <span className="text-xs font-normal text-brown/65">
                + {stapleSelectedCount} pre-selected staples
              </span>
              <button
                type="button"
                onClick={resetToStaples}
                className="cursor-pointer text-xs font-medium text-chilli underline underline-offset-2 hover:text-brown"
              >
                Reset to staples
              </button>
            </div>
            {selectedChips.length > 0 && (
              <div className="flex max-w-full gap-1.5 overflow-x-auto pb-0.5">
                {selectedChips.slice(0, 8).map((chip) => (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => toggleIngredient(chip.id)}
                    aria-label={`Remove ${chip.name}`}
                    className={`shrink-0 cursor-pointer rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors hover:bg-chilli hover:text-cream ${
                      STAPLE_SET.has(chip.id)
                        ? 'bg-brown/10 text-brown/80'
                        : 'bg-turmeric/50 text-brown'
                    }`}
                  >
                    {chip.name} ×
                  </button>
                ))}
                {selectedChips.length > 8 && (
                  <span className="shrink-0 self-center text-xs font-normal text-brown/65">
                    +{selectedChips.length - 8} more
                  </span>
                )}
              </div>
            )}
          </div>

          <Link to="/results" className="btn-primary shrink-0 px-7 py-3.5 text-base no-underline">
            Find Recipes
            <svg
              viewBox="0 0 20 20"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 10h12M11 5l5 5-5 5" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
