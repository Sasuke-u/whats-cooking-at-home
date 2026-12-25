import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { DietMark } from '../components/DietMark';
import { RecipeCard } from '../components/RecipeCard';
import { useFridge } from '../context/FridgeContext';
import { RECIPES, filterRecipes, matchRecipes } from '../lib/recipeMatch';
import type { Difficulty, DishType, TimeFilter } from '../types/recipe';

const TYPE_OPTIONS: Array<{ value: DishType | 'all'; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'veg', label: 'Veg' },
  { value: 'egg', label: 'Egg' },
  { value: 'non-veg', label: 'Non-veg' },
];

const TIME_OPTIONS: Array<{ value: TimeFilter; label: string }> = [
  { value: 'all', label: 'Any time' },
  { value: 'under-25', label: 'Under 25 min' },
  { value: '25-45', label: '25–45 min' },
  { value: 'over-45', label: 'Over 45 min' },
];

const DIFFICULTY_OPTIONS: Array<{ value: Difficulty | 'all'; label: string }> = [
  { value: 'all', label: 'All levels' },
  { value: 'Easy', label: 'Easy' },
  { value: 'Medium', label: 'Medium' },
  { value: 'Hard', label: 'Hard' },
];

function parseTypeParam(value: string | null): DishType | 'all' {
  if (value === 'veg' || value === 'egg' || value === 'non-veg') return value;
  return 'all';
}

export function ResultsPage() {
  const { selectedIds, mainSelectedCount } = useFridge();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState('');
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<Difficulty | 'all'>('all');

  const typeFilter = parseTypeParam(searchParams.get('type'));

  const setTypeFilter = (next: DishType | 'all') => {
    const updated = new URLSearchParams(searchParams);
    if (next === 'all') updated.delete('type');
    else updated.set('type', next);
    setSearchParams(updated, { replace: true });
  };

  const matched = useMemo(() => matchRecipes(RECIPES, selectedIds), [selectedIds]);

  const filtered = useMemo(
    () =>
      filterRecipes(matched, {
        query,
        type: typeFilter,
        time: timeFilter,
        difficulty: difficultyFilter,
      }),
    [matched, query, typeFilter, timeFilter, difficultyFilter],
  );

  const hasActiveFilters =
    query.trim().length > 0 ||
    typeFilter !== 'all' ||
    timeFilter !== 'all' ||
    difficultyFilter !== 'all';

  const clearFilters = () => {
    setQuery('');
    setTypeFilter('all');
    setTimeFilter('all');
    setDifficultyFilter('all');
  };

  return (
    <section className="bg-cream py-10 sm:py-14">
      <div className="container-page">
        {/* Page Header */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-block rounded-full bg-turmeric px-4 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-brown">
              {filtered.length} of {RECIPES.length} Dishes
            </span>
            <h1 className="mt-4 text-4xl font-bold text-brown sm:text-5xl lg:text-6xl">
              Matching Recipes
            </h1>
            <p className="mt-3 max-w-2xl text-base font-normal text-[var(--ink-brown-muted)] sm:text-lg">
              Sorted by main-ingredient match % so the dishes closest to your kitchen come first.
            </p>
          </div>

          <Link to="/fridge" className="btn-outline shrink-0 self-start no-underline md:self-auto">
            {mainSelectedCount > 0
              ? `Edit Fridge (${mainSelectedCount})`
              : 'Open the Fridge'}
          </Link>
        </div>

        {/* Staples-only notice */}
        {mainSelectedCount === 0 && (
          <div className="mt-7 flex flex-col gap-4 rounded-[2rem] border-2 border-brown/15 bg-turmeric/35 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <h2 className="font-heading text-xl font-bold text-brown">
                Only pantry staples are selected right now
              </h2>
              <p className="mt-1 text-sm font-normal text-brown/85">
                Salt, chilli powder, turmeric, and oil don&apos;t raise match %. Add vegetables,
                dals, eggs, or meat in the fridge to rank dishes by what you have.
              </p>
            </div>
            <Link to="/fridge" className="btn-primary shrink-0 self-start no-underline sm:self-auto">
              Open the Fridge
            </Link>
          </div>
        )}

        {/* Search & Filters */}
        <div className="mt-8 rounded-[2rem] border-2 border-brown/12 bg-cream p-5 sm:p-6">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Search input matching Tenglish and English */}
            <div className="relative lg:col-span-5">
              <label htmlFor="recipe-search" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-brown/70">
                Search dish name (Tenglish or English)
              </label>
              <div className="relative">
                <svg
                  viewBox="0 0 20 20"
                  className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-brown/55"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="9" cy="9" r="6" />
                  <path d="M14 14l4 4" />
                </svg>
                <input
                  id="recipe-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Try vankaya, brinjal, egg, kodi..."
                  className="w-full rounded-full border-2 border-brown/20 bg-cream py-3 pr-10 pl-12 text-sm font-normal text-brown placeholder:text-brown/50 focus:border-brown focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear recipe search"
                    className="absolute top-1/2 right-3 grid h-7 w-7 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-brown/10 text-xs font-medium text-brown hover:bg-brown/20"
                  >
                    ×
                  </button>
                )}
              </div>
            </div>

            {/* Time filter */}
            <div className="lg:col-span-3">
              <label htmlFor="time-filter" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-brown/70">
                Cooking time
              </label>
              <select
                id="time-filter"
                value={timeFilter}
                onChange={(e) => setTimeFilter(e.target.value as TimeFilter)}
                className="w-full cursor-pointer rounded-full border-2 border-brown/20 bg-cream px-4 py-3 text-sm font-medium text-brown focus:border-brown focus:outline-none"
              >
                {TIME_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Difficulty filter */}
            <div className="lg:col-span-3">
              <label htmlFor="difficulty-filter" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-brown/70">
                Difficulty
              </label>
              <select
                id="difficulty-filter"
                value={difficultyFilter}
                onChange={(e) => setDifficultyFilter(e.target.value as Difficulty | 'all')}
                className="w-full cursor-pointer rounded-full border-2 border-brown/20 bg-cream px-4 py-3 text-sm font-medium text-brown focus:border-brown focus:outline-none"
              >
                {DIFFICULTY_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Clear button */}
            <div className="flex items-end lg:col-span-1">
              <button
                type="button"
                onClick={clearFilters}
                disabled={!hasActiveFilters}
                className={`w-full rounded-full border-2 px-3 py-3 text-xs font-medium transition-colors ${
                  hasActiveFilters
                    ? 'cursor-pointer border-chilli text-chilli hover:bg-chilli hover:text-cream'
                    : 'cursor-not-allowed border-brown/12 text-brown/35'
                }`}
              >
                Clear
              </button>
            </div>
          </div>

          {/* Dietary type pills */}
          <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter by dish type">
            {TYPE_OPTIONS.map((option) => {
              const active = typeFilter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setTypeFilter(option.value)}
                  aria-pressed={active}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full border-2 px-4 py-2 text-sm font-medium transition-colors ${
                    active
                      ? 'border-brown bg-turmeric text-brown'
                      : 'border-brown/15 bg-cream text-brown hover:border-brown hover:bg-turmeric/25'
                  }`}
                >
                  {option.value !== 'all' && <DietMark type={option.value} size="sm" />}
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Grid or Empty State */}
        {filtered.length === 0 ? (
          <div className="mt-10 rounded-[2.25rem] border-2 border-dashed border-brown/20 bg-cream px-6 py-16 text-center">
            <h2 className="font-heading text-2xl font-bold text-brown sm:text-3xl">
              No dishes match your filters
            </h2>
            <p className="mx-auto mt-3 max-w-md text-base font-normal text-[var(--ink-brown-muted)]">
              Try clearing a filter, searching with a different Tenglish or English word, or adding
              more ingredients in your fridge.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={clearFilters} className="btn-primary">
                Clear Filters
              </button>
              <Link to="/fridge" className="btn-outline no-underline">
                Open the Fridge
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
