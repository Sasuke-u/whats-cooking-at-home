import { Link } from 'react-router-dom';
import { CurveDivider } from '../components/CurveDivider';
import { DietMark, type DishType } from '../components/DietMark';
import { DishPhotoSlot } from '../components/DishPhotoSlot';
import { FridgePreviewCard } from '../components/FridgePreviewCard';
import { PopularSlider } from '../components/PopularSlider';
import { TiltPanel } from '../components/TiltPanel';
import { HERO_DISH_PHOTO, POPULAR_DISHES } from '../data/popularDishes';

interface CategoryCard {
  type: DishType;
  title: string;
  description: string;
  hoverClass: string;
  href: string;
}

const CATEGORIES: CategoryCard[] = [
  {
    type: 'veg',
    title: 'Veg',
    description: 'Pappu, pulusu, vankaya kura, and comforting Andhra greens for every day.',
    hoverClass: 'hover:bg-turmeric hover:border-brown',
    href: '/results?type=veg',
  },
  {
    type: 'egg',
    title: 'Egg',
    description: 'Quick guddu pulusu, spicy egg roasts, and weeknight rice companions.',
    hoverClass: 'hover:bg-turmeric hover:border-brown',
    href: '/results?type=egg',
  },
  {
    type: 'non-veg',
    title: 'Non-veg',
    description: 'Bold kodi vepudu, gongura mutton, and coastal prawn classics from home.',
    hoverClass: 'hover:bg-chilli hover:border-chilli hover:text-cream',
    href: '/results?type=non-veg',
  },
];

export function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="relative overflow-hidden bg-cream pt-12 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
        <div className="container-page flex flex-col items-center text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-brown/15 bg-turmeric/25 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-brown">
            Telugu Home-Style Cooking
          </p>

          <h1 className="mt-8 max-w-5xl text-[clamp(2.85rem,7.5vw,5.85rem)] font-bold leading-[1.04] tracking-[-0.025em] text-brown">
            <span className="inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-4 sm:gap-x-5">
              <span>What&apos;s Cooking</span>
              <span
                className="relative inline-flex h-[1.12em] w-[2.15em] shrink-0 overflow-hidden rounded-full border-4 border-brown bg-turmeric/35 align-middle shadow-[0_14px_30px_-14px_rgba(43,26,18,0.45)]"
                aria-label="Featured Telugu home-style dish photo slot"
              >
                <DishPhotoSlot
                  src={HERO_DISH_PHOTO}
                  alt="Featured Telugu home-style dish"
                  tone="turmeric"
                  priority
                />
              </span>
              <span>At Home?</span>
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-[var(--ink-brown-muted)] sm:text-xl">
            Open the fridge, tap what you have on hand, and discover authentic Telugu dishes
            matched right to your kitchen.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link to="/fridge" className="btn-primary px-8 py-4 text-lg no-underline">
              Open the Fridge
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
            <Link to="/results" className="btn-outline px-7 py-3.5 text-base no-underline">
              Browse Recipes
            </Link>
          </div>
        </div>
      </section>

      <CurveDivider topColor="#FFF6E5" bottomColor="#F2A900" />

      {/* 2. 3D Fridge Section */}
      <section className="bg-turmeric py-16 sm:py-24">
        <TiltPanel className="container-page">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <span className="inline-block rounded-full bg-cream px-4 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-brown">
              Interactive 3D Fridge
            </span>
            <h2 className="mt-5 text-4xl font-bold leading-[1.06] text-brown sm:text-5xl lg:text-6xl">
              Pick what&apos;s on your shelves.
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-brown/85">
              Swing open the fridge door and tap the ingredients waiting inside. Pantry staples —
              salt, chilli powder, turmeric, and oil — are already selected so you can start
              cooking faster.
            </p>

            <ul className="mt-7 grid max-w-md grid-cols-1 gap-3 text-base font-normal text-brown sm:grid-cols-2">
              <li className="flex items-center gap-2.5">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-cream font-heading text-sm font-medium text-brown">
                  1
                </span>
                Open the 3D door
              </li>
              <li className="flex items-center gap-2.5">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-cream font-heading text-sm font-medium text-brown">
                  2
                </span>
                Tap your ingredients
              </li>
              <li className="flex items-center gap-2.5">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-cream font-heading text-sm font-medium text-brown">
                  3
                </span>
                See match % instantly
              </li>
              <li className="flex items-center gap-2.5">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-cream font-heading text-sm font-medium text-brown">
                  4
                </span>
                Follow step-by-step
              </li>
            </ul>

            <div className="mt-9">
              <Link to="/fridge" className="btn-primary px-8 py-4 text-base no-underline">
                Open the Fridge
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <FridgePreviewCard />
          </div>
          </div>
        </TiltPanel>
      </section>

      <CurveDivider topColor="#F2A900" bottomColor="#FFF6E5" flip />

      {/* 3. Veg, Egg, Non-veg Cards */}
      <section className="bg-cream py-16 sm:py-24">
        <TiltPanel className="container-page">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="inline-block rounded-full bg-turmeric/30 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-brown">
                By Preference
              </span>
              <h2 className="mt-4 text-4xl font-bold text-brown sm:text-5xl">
                Choose your plate.
              </h2>
            </div>
            <p className="max-w-md text-base text-[var(--ink-brown-muted)]">
              Filter straight into everyday vegetarian dishes, quick egg meals, or bold non-veg
              Telugu classics.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CATEGORIES.map((category) => {
              const isNonVeg = category.type === 'non-veg';
              return (
                <Link
                  key={category.type}
                  to={category.href}
                  className={`group flex min-h-[260px] flex-col justify-between rounded-[2rem] border-2 border-brown/15 bg-cream p-8 text-brown no-underline transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_42px_-22px_rgba(43,26,18,0.38)] ${category.hoverClass}`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2 rounded-full bg-cream px-3.5 py-2 text-brown">
                      <DietMark type={category.type} size="md" showLabel />
                    </div>
                    <span
                      aria-hidden="true"
                      className={`grid h-11 w-11 place-items-center rounded-full border border-current/20 transition-transform duration-300 group-hover:translate-x-1 ${
                        isNonVeg ? 'group-hover:bg-cream group-hover:text-chilli' : 'group-hover:bg-brown group-hover:text-cream'
                      }`}
                    >
                      <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 10h12M11 5l5 5-5 5" />
                      </svg>
                    </span>
                  </div>

                  <div className="mt-10">
                    <h3 className="font-heading text-4xl font-bold">{category.title}</h3>
                    <p
                      className={`mt-3 text-base leading-relaxed opacity-80 ${
                        isNonVeg ? 'group-hover:opacity-95' : ''
                      }`}
                    >
                      {category.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </TiltPanel>
      </section>

      <CurveDivider topColor="#FFF6E5" bottomColor="#F2A900" />

      {/* 4. Popular Dishes Slider */}
      <section className="bg-turmeric py-16 sm:py-24">
        <TiltPanel className="container-page">
          <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-block rounded-full bg-cream px-4 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-brown">
                House Favourites
              </span>
              <h2 className="mt-4 text-4xl font-bold text-brown sm:text-5xl">
                Popular Dishes
              </h2>
            </div>
            <Link to="/results" className="btn-outline shrink-0 self-start no-underline sm:self-auto">
              View All Recipes
            </Link>
          </div>

          <PopularSlider dishes={POPULAR_DISHES} />
        </TiltPanel>
      </section>

      <CurveDivider topColor="#F2A900" bottomColor="#FFF6E5" flip />

      {/* Closing CTA band flowing smoothly into Footer curve */}
      <section className="bg-cream py-16 sm:py-20">
        <TiltPanel className="container-page">
          <div className="flex flex-col items-center rounded-[2.5rem] border-2 border-brown/12 bg-cream px-6 py-12 text-center shadow-[0_20px_50px_-30px_rgba(43,26,18,0.28)] sm:px-12 sm:py-16">
          <h2 className="max-w-2xl text-3xl font-bold text-brown sm:text-5xl">
            Ready to see what&apos;s cooking tonight?
          </h2>
          <p className="mt-4 max-w-xl text-base text-[var(--ink-brown-muted)] sm:text-lg">
            Start with the ingredients you already have — no sign-up needed, favourites saved
            right in your browser.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/fridge" className="btn-primary px-8 py-4 text-base no-underline">
              Open the Fridge
            </Link>
            <Link to="/favourites" className="btn-outline px-7 py-3.5 text-base no-underline">
              My Favourites
            </Link>
          </div>
          </div>
        </TiltPanel>
      </section>
    </>
  );
}
