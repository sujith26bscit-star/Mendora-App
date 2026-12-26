import { useState } from 'react';
import { CloseIcon, MenuIcon, WrenchLogo } from './Icons';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-stone-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-stone-900"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-700 text-white shadow-sm">
            <WrenchLogo className="h-5 w-5" />
          </span>
          <span>Mendora</span>
        </a>

        <nav className="hidden items-center gap-6 text-sm font-medium text-stone-600 sm:flex">
          <a href="#recommendations" className="transition hover:text-brand-700">
            Explore
          </a>
          <a href="#how-it-works" className="transition hover:text-brand-700">
            How it works
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-stone-600 transition hover:bg-stone-100 sm:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {menuOpen && (
        <nav className="border-t border-stone-200 bg-white px-4 py-3 sm:hidden">
          <div className="flex flex-col gap-2 text-sm font-medium text-stone-700">
            <a
              href="#recommendations"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-stone-100"
            >
              Explore
            </a>
            <a
              href="#how-it-works"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-stone-100"
            >
              How it works
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
