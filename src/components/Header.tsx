import { useState } from 'react';
import { CloseIcon, MenuIcon, WrenchLogo } from './Icons';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-gray-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-gray-900"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white shadow-sm">
            <WrenchLogo className="h-5 w-5" />
          </span>
          <span>Mendora</span>
        </a>

        <nav className="hidden items-center gap-1 sm:flex">
          <a
            href="#recommendations"
            className="rounded-xl px-3.5 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-100 hover:text-brand-700"
          >
            Explore
          </a>
          <a
            href="#how-it-works"
            className="rounded-xl px-3.5 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-100 hover:text-brand-700"
          >
            How it works
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-600 transition hover:bg-gray-50 hover:text-brand-700 sm:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {menuOpen && (
        <nav className="border-t border-gray-200 bg-gray-50 px-4 py-3 sm:hidden">
          <div className="flex flex-col gap-1 rounded-2xl border border-gray-200 bg-white p-2 shadow-sm">
            <a
              href="#recommendations"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-brand-50 hover:text-brand-700"
            >
              Explore
            </a>
            <a
              href="#how-it-works"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-brand-50 hover:text-brand-700"
            >
              How it works
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
