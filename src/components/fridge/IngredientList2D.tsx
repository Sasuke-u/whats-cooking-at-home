import { INGREDIENT_CATEGORY_LABELS, INGREDIENT_CATEGORY_ORDER } from '../../data/ingredients';
import type { FridgeIngredient, IngredientCategory } from '../../types/recipe';

interface IngredientList2DProps {
  ingredients: FridgeIngredient[];
  selectedIds: Set<string>;
  onToggle: (id: string) => void;
  compact?: boolean;
}

export function IngredientList2D({
  ingredients,
  selectedIds,
  onToggle,
  compact = false,
}: IngredientList2DProps) {
  if (ingredients.length === 0) {
    return (
      <div className="rounded-[1.75rem] border-2 border-dashed border-brown/20 bg-cream px-6 py-12 text-center">
        <p className="font-heading text-xl font-bold text-brown">No matching ingredients</p>
        <p className="mt-2 text-sm text-[var(--ink-brown-muted)]">
          Try a different keyword or switch back to &ldquo;All&rdquo; categories.
        </p>
      </div>
    );
  }

  const grouped = INGREDIENT_CATEGORY_ORDER.reduce<
    Array<{ category: IngredientCategory; items: FridgeIngredient[] }>
  >((acc, category) => {
    const items = ingredients.filter((item) => item.category === category);
    if (items.length > 0) acc.push({ category, items });
    return acc;
  }, []);

  return (
    <div className={compact ? 'space-y-5' : 'space-y-8'}>
      {grouped.map(({ category, items }) => (
        <section key={category}>
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="font-heading text-lg font-bold text-brown sm:text-xl">
              {INGREDIENT_CATEGORY_LABELS[category]}
            </h2>
            <span className="rounded-full bg-brown/8 px-2.5 py-0.5 text-xs font-medium text-brown/75">
              {items.filter((i) => selectedIds.has(i.id)).length}/{items.length}
            </span>
          </div>

          <div
            className={
              compact
                ? 'grid grid-cols-2 gap-2.5'
                : 'grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5'
            }
          >
            {items.map((item) => {
              const active = selectedIds.has(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onToggle(item.id)}
                  aria-pressed={active}
                  className={`group flex min-h-[48px] cursor-pointer items-center justify-between gap-2 rounded-2xl border-2 px-3.5 py-2.5 text-left text-sm font-medium transition-all duration-150 ${
                    active
                      ? 'border-brown bg-turmeric text-brown shadow-[0_6px_14px_-8px_rgba(43,26,18,0.45)]'
                      : 'border-brown/12 bg-cream text-brown hover:border-brown hover:bg-turmeric/25'
                  }`}
                >
                  <span className="leading-snug">
                    {item.name}
                    {item.preselected && (
                      <span className="ml-1.5 inline-block rounded-full bg-brown/12 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-brown/80">
                        Staple
                      </span>
                    )}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`grid h-5 w-5 shrink-0 place-items-center rounded-full text-xs font-medium transition-colors ${
                      active ? 'bg-chilli text-cream' : 'border border-brown/25 bg-cream text-brown/45'
                    }`}
                  >
                    {active ? '✓' : '+'}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
