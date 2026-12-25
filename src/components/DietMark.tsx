export type DishType = 'veg' | 'egg' | 'non-veg';

interface DietMarkProps {
  type: DishType;
  size?: 'sm' | 'md';
  showLabel?: boolean;
  inverted?: boolean;
}

const META: Record<DishType, { label: string; border: string; fill: string; shape: 'dot' | 'triangle' }> = {
  // Leaf green (#2E7D32) is strictly reserved for the vegetarian mark.
  veg: { label: 'Veg', border: '#2E7D32', fill: '#2E7D32', shape: 'dot' },
  egg: { label: 'Egg', border: '#B77900', fill: '#F2A900', shape: 'dot' },
  'non-veg': { label: 'Non-veg', border: '#C62828', fill: '#C62828', shape: 'triangle' },
};

export function DietMark({ type, size = 'sm', showLabel = false, inverted = false }: DietMarkProps) {
  const { label, border, fill, shape } = META[type];
  const boxSize = size === 'md' ? 'h-5 w-5' : 'h-4 w-4';
  const dotSize = size === 'md' ? 'h-2.5 w-2.5' : 'h-2 w-2';
  const effectiveBorder = inverted && type !== 'veg' ? '#FFF6E5' : border;
  const effectiveFill = inverted && type !== 'veg' ? '#FFF6E5' : fill;

  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        aria-label={label}
        role="img"
        className={`grid shrink-0 place-items-center rounded-[4px] border-2 bg-cream ${boxSize}`}
        style={{
          borderColor: effectiveBorder,
          backgroundColor: inverted && type !== 'veg' ? 'transparent' : '#FFF6E5',
        }}
      >
        {shape === 'triangle' ? (
          <svg
            viewBox="0 0 10 10"
            className={dotSize}
            aria-hidden="true"
          >
            <polygon points="5,1 9,9 1,9" fill={effectiveFill} />
          </svg>
        ) : (
          <span
            className={`rounded-full ${dotSize}`}
            style={{ backgroundColor: effectiveFill }}
          />
        )}
      </span>
      {showLabel && (
        <span className="font-heading text-xs font-medium uppercase tracking-wider">
          {label}
        </span>
      )}
    </span>
  );
}
