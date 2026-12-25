import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/fridge', label: 'Fridge' },
  { to: '/results', label: 'Recipes' },
  { to: '/favourites', label: 'Favourites' },
] as const;

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-brown-soft)] bg-cream/92 backdrop-blur-md">
      <div className="container-page flex h-20 items-center justify-between gap-4">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="inline-flex items-center gap-2.5 text-brown no-underline"
        >
          <span
            aria-hidden="true"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-chilli text-cream"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M4 13h16c0 4.4-3.6 7-8 7s-8-2.6-8-7Z" fill="currentColor" stroke="none" />
              <path d="M2.5 13h19" stroke="#F2A900" strokeLinecap="round" />
              <path d="M9.5 9.5c0-1.2 1-1.8 1-3M14.5 9.5c0-1.2 1-1.8 1-3" stroke="#F2A900" strokeLinecap="round" />
            </svg>
          </span>
          <span className="font-heading text-lg font-bold tracking-tight sm:text-xl">
            What&apos;s Cooking At Home?
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-2 md:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-full px-5 py-2.5 font-heading text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-turmeric text-brown'
                    : 'text-brown hover:bg-brown/8'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          className="grid h-11 w-11 place-items-center rounded-full border-2 border-brown/20 text-brown transition-colors hover:bg-turmeric/40 md:hidden"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            {menuOpen ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-[var(--border-brown-soft)] bg-cream px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-2xl px-4 py-3 font-heading text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-turmeric text-brown'
                      : 'text-brown hover:bg-brown/8'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
