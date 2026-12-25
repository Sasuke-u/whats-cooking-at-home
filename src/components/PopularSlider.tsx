import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { PopularDish } from '../data/popularDishes';
import { DietMark } from './DietMark';
import { DishPhotoSlot } from './DishPhotoSlot';

interface PopularSliderProps {
  dishes: PopularDish[];
}

export function PopularSlider({ dishes }: PopularSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const count = dishes.length;

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + count) % count);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % count);

  const prevIndex = (activeIndex - 1 + count) % count;
  const nextIndex = (activeIndex + 1) % count;

  const visibleSlots = [
    { dish: dishes[prevIndex], index: prevIndex, position: 'left' as const },
    { dish: dishes[activeIndex], index: activeIndex, position: 'center' as const },
    { dish: dishes[nextIndex], index: nextIndex, position: 'right' as const },
  ];

  return (
    <div className="relative" aria-roledescription="carousel" aria-label="Popular Telugu dishes">
      {/* Desktop & mobile slider row */}
      <div className="grid grid-cols-1 items-center gap-5 md:grid-cols-12 md:gap-6">
        {visibleSlots.map(({ dish, index, position }) => {
          const isCenter = position === 'center';

          if (!isCenter) {
            return (
              <button
                key={`${position}-${dish.id}`}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show ${dish.tenglishName} (${dish.englishName})`}
                className="group hidden cursor-pointer flex-col overflow-hidden rounded-[2rem] border-2 border-brown/15 bg-cream/85 text-left text-brown transition-all duration-300 hover:border-brown hover:bg-brown hover:text-cream md:col-span-3 md:flex md:scale-[0.9] md:opacity-85 md:hover:opacity-100"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <DishPhotoSlot
                    src={dish.image}
                    alt={`${dish.tenglishName} — ${dish.englishName}`}
                    tone="cream"
                    className="transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <DietMark type={dish.type} size="sm" />
                    <span className="text-xs font-normal opacity-70">{dish.timeMinutes} min</span>
                  </div>
                  <h3 className="mt-3 font-heading text-xl font-bold leading-tight">
                    {dish.tenglishName}
                  </h3>
                  <p className="mt-1 text-sm opacity-75">{dish.englishName}</p>
                </div>
              </button>
            );
          }

          return (
            <article
              key={`center-${dish.id}`}
              aria-current="true"
              className="slider-card-enter group md:col-span-6"
            >
              <Link
                to={`/recipe/${dish.id}`}
                className="flex flex-col overflow-hidden rounded-[2.25rem] border-2 border-brown bg-cream text-brown no-underline shadow-[0_24px_50px_-20px_rgba(43,26,18,0.38)] transition-all duration-300 hover:bg-brown hover:text-cream"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <DishPhotoSlot
                    src={dish.image}
                    alt={`${dish.tenglishName} — ${dish.englishName}`}
                    label="Photo Slot"
                    tone="cream"
                    className="transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-cream px-3.5 py-1.5 text-xs font-medium uppercase tracking-wider text-brown shadow-sm">
                    <DietMark type={dish.type} size="sm" showLabel />
                  </span>
                </div>

                <div className="flex flex-col gap-4 p-6 sm:p-8">
                  <div>
                    <h3 className="font-heading text-3xl font-bold leading-tight sm:text-4xl">
                      {dish.tenglishName}
                    </h3>
                    <p className="mt-1.5 text-base font-normal opacity-75 sm:text-lg">
                      {dish.englishName}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-current/12 pt-4">
                    <div className="flex items-center gap-4 text-sm font-normal opacity-85">
                      <span>{dish.timeMinutes} mins</span>
                      <span aria-hidden="true">&bull;</span>
                      <span>{dish.difficulty}</span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-chilli px-4 py-2 font-heading text-xs font-medium uppercase tracking-wider text-cream transition-transform group-hover:translate-x-0.5">
                      View Recipe
                      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3 8h10M9 4l4 4-4 4" />
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            </article>
          );
        })}
      </div>

      {/* Controls */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2" role="tablist" aria-label="Choose featured dish">
          {dishes.map((dish, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={dish.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Slide ${idx + 1}: ${dish.tenglishName}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-3 cursor-pointer rounded-full transition-all duration-200 ${
                  active ? 'w-9 bg-chilli' : 'w-3 bg-brown/30 hover:bg-brown/60'
                }`}
              />
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous dish"
            className="grid h-12 w-12 cursor-pointer place-items-center rounded-full border-2 border-brown bg-cream text-brown transition-colors hover:bg-brown hover:text-cream"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next dish"
            className="grid h-12 w-12 cursor-pointer place-items-center rounded-full border-2 border-brown bg-cream text-brown transition-colors hover:bg-brown hover:text-cream"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
