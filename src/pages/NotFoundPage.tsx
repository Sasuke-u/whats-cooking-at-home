import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-page">
        <span className="inline-block rounded-full bg-turmeric px-4 py-1.5 font-heading text-xs font-medium uppercase tracking-wider text-brown">
          404
        </span>
        <h1 className="mt-5 text-4xl font-bold text-brown sm:text-6xl">
          Page not found
        </h1>
        <p className="mt-4 max-w-xl text-lg text-[var(--ink-brown-muted)]">
          That page isn&apos;t on the menu. Head back home or open the fridge to start cooking.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/" className="btn-primary no-underline">
            Go Home
          </Link>
          <Link to="/fridge" className="btn-outline no-underline">
            Open the Fridge
          </Link>
        </div>
      </div>
    </section>
  );
}
