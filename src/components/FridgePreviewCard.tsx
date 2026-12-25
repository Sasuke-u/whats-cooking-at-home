import { Link } from 'react-router-dom';

const STAPLES = ['Salt', 'Chilli Powder', 'Turmeric', 'Oil'] as const;

export function FridgePreviewCard() {
  return (
    <Link
      to="/fridge"
      aria-label="Open the interactive 3D Fridge"
      className="group relative mx-auto block w-full max-w-md rounded-[2.5rem] bg-cream p-6 text-brown no-underline shadow-[0_28px_60px_-24px_rgba(43,26,18,0.42)] transition-transform duration-300 hover:-translate-y-1 sm:p-8"
    >
      {/* Stylized ajar fridge illustration */}
      <div className="relative mx-auto aspect-[4/4.3] w-full max-w-[290px]" aria-hidden="true">
        {/* Shadow beneath fridge */}
        <div className="absolute right-4 bottom-0 left-4 h-4 rounded-full bg-brown/15 blur-sm" />

        {/* Back cabinet & shelves */}
        <div className="absolute inset-x-4 top-2 bottom-4 flex flex-col justify-between overflow-hidden rounded-[2rem] border-4 border-brown bg-[#FCE6B0] p-3.5 shadow-inner">
          {/* Top shelf */}
          <div className="flex items-end justify-around border-b-4 border-brown/80 pb-2 pt-3">
            <span className="h-8 w-6 rounded-t-md bg-chilli" />
            <span className="h-7 w-7 rounded-full bg-turmeric ring-2 ring-brown/40" />
            <span className="h-9 w-5 rounded-t-lg bg-brown/85" />
          </div>
          {/* Middle shelf */}
          <div className="flex items-end justify-around border-b-4 border-brown/80 pb-2 pt-3">
            <span className="h-7 w-9 rounded-full bg-chilli/90" />
            <span className="h-8 w-6 rounded-md bg-cream ring-2 ring-brown/50" />
            <span className="h-7 w-7 rounded-full bg-turmeric ring-2 ring-brown/40" />
          </div>
          {/* Bottom crisper */}
          <div className="mt-2 flex h-16 items-center justify-center rounded-2xl border-2 border-brown/50 bg-cream/75">
            <div className="flex gap-2">
              <span className="h-6 w-6 rounded-full bg-chilli/80" />
              <span className="h-6 w-8 rounded-full bg-turmeric" />
              <span className="h-6 w-6 rounded-full bg-brown/60" />
            </div>
          </div>
        </div>

        {/* Slightly open door panel swung left */}
        <div
          className="absolute inset-y-2 left-0 w-[56%] origin-left rounded-[2rem] border-4 border-brown bg-cream shadow-[10px_10px_28px_rgba(43,26,18,0.22)] transition-transform duration-500 ease-out group-hover:-rotate-6"
          style={{ transform: 'perspective(900px) rotateY(-38deg)' }}
        >
          {/* Upper freezer seam */}
          <div className="absolute inset-x-0 top-[34%] border-t-4 border-brown/20" />
          {/* Handles */}
          <div className="absolute top-[15%] right-3 h-10 w-2.5 rounded-full bg-chilli" />
          <div className="absolute top-[42%] right-3 h-16 w-2.5 rounded-full bg-chilli" />
          {/* Small decorative badge */}
          <div className="absolute bottom-5 left-4 rounded-full bg-turmeric px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-brown">
            3D View
          </div>
        </div>
      </div>

      {/* Pre-selected staples pill strip */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2 border-t border-brown/12 pt-4">
        <span className="mr-1 text-xs font-medium uppercase tracking-wider text-brown/65">
          Pre-selected:
        </span>
        {STAPLES.map((item) => (
          <span
            key={item}
            className="rounded-full bg-turmeric/35 px-2.5 py-1 text-xs font-medium text-brown"
          >
            {item}
          </span>
        ))}
      </div>
    </Link>
  );
}
