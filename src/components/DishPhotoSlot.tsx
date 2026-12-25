import { useState } from 'react';

interface DishPhotoSlotProps {
  /** Optional path under /images/... when a real photo is available. */
  src?: string;
  alt: string;
  label?: string;
  className?: string;
  priority?: boolean;
  tone?: 'cream' | 'turmeric' | 'brown';
}

const TONE_STYLES = {
  cream: {
    bg: 'linear-gradient(145deg, #FFF6E5 0%, #F8E2B4 100%)',
    ring: 'rgba(43, 26, 18, 0.14)',
    ink: '#2B1A12',
    accent: '#C62828',
    steam: '#F2A900',
  },
  turmeric: {
    bg: 'linear-gradient(145deg, #F6BC28 0%, #DF9800 100%)',
    ring: 'rgba(43, 26, 18, 0.16)',
    ink: '#2B1A12',
    accent: '#C62828',
    steam: '#FFF6E5',
  },
  brown: {
    bg: 'linear-gradient(145deg, #3A2419 0%, #2B1A12 100%)',
    ring: 'rgba(255, 246, 229, 0.16)',
    ink: '#FFF6E5',
    accent: '#F2A900',
    steam: '#F2A900',
  },
} as const;

export function DishPhotoSlot({
  src,
  alt,
  label,
  className = '',
  priority = false,
  tone = 'cream',
}: DishPhotoSlotProps) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(src) && !failed;
  const palette = TONE_STYLES[tone];

  if (showImage) {
    return (
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden select-none ${className}`}
      style={{ background: palette.bg, color: palette.ink }}
    >
      {/* Subtle decorative concentric plate ring */}
      <svg
        viewBox="0 0 160 120"
        className="h-[68%] max-h-36 w-auto opacity-95"
        fill="none"
        aria-hidden="true"
      >
        <ellipse cx="80" cy="76" rx="58" ry="26" stroke={palette.ring} strokeWidth="2.5" />
        <ellipse cx="80" cy="74" rx="44" ry="18" fill={palette.accent} fillOpacity="0.16" />
        {/* Warm handi/bowl silhouette */}
        <path
          d="M44 68h72c0 20-16 32-36 32s-36-12-36-32Z"
          fill={palette.accent}
        />
        <path
          d="M38 68h84"
          stroke={palette.ink}
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        {/* Rising steam curves */}
        <path
          d="M66 56c0-7 5-10 5-17M80 54c0-8 5-11 5-19M94 56c0-7 5-10 5-17"
          stroke={palette.steam}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>
      {label && (
        <span className="mt-1 px-3 text-center text-[11px] font-medium uppercase tracking-[0.14em] opacity-65">
          {label}
        </span>
      )}
    </div>
  );
}
