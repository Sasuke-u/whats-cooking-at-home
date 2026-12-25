import { Link } from 'react-router-dom';
import { CurveDivider } from './CurveDivider';

export function Footer() {
  return (
    <div className="mt-auto">
      <CurveDivider topColor="transparent" bottomColor="#2B1A12" />
      <footer className="bg-brown py-12 text-cream">
        <div className="container-page flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
              What&apos;s Cooking At Home?
            </p>
            <p className="mt-2 max-w-md text-sm text-cream/75">
              Telugu home-style cooking from the ingredients already waiting in your kitchen.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-3">
            <Link
              to="/fridge"
              className="rounded-full border border-cream/25 px-4 py-2 font-heading text-sm font-medium text-cream transition-colors hover:bg-turmeric hover:border-turmeric hover:text-brown"
            >
              Fridge
            </Link>
            <Link
              to="/results"
              className="rounded-full border border-cream/25 px-4 py-2 font-heading text-sm font-medium text-cream transition-colors hover:bg-turmeric hover:border-turmeric hover:text-brown"
            >
              Recipes
            </Link>
            <Link
              to="/favourites"
              className="rounded-full border border-cream/25 px-4 py-2 font-heading text-sm font-medium text-cream transition-colors hover:bg-turmeric hover:border-turmeric hover:text-brown"
            >
              Favourites
            </Link>
          </nav>
        </div>

        <div className="container-page mt-10 border-t border-cream/15 pt-6 text-xs text-cream/60">
          <p>&copy; {new Date().getFullYear()} What&apos;s Cooking At Home?</p>
        </div>
      </footer>
    </div>
  );
}
