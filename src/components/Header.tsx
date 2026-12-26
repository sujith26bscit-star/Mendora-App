import type { ReactNode } from 'react';
import { NAV_ITEMS, type AppSection } from '../types/navigation';
import {
  BookOpenIcon,
  CompassIcon,
  HomeIcon,
  PlusIcon,
  UserIcon,
  WrenchLogo,
} from './Icons';

interface HeaderProps {
  activeSection: AppSection;
  onNavigate: (section: AppSection) => void;
}

const NAV_ICONS: Record<AppSection, ReactNode> = {
  home: <HomeIcon className="h-4 w-4" />,
  explore: <CompassIcon className="h-4 w-4" />,
  add: <PlusIcon className="h-4 w-4" />,
  guides: <BookOpenIcon className="h-4 w-4" />,
  profile: <UserIcon className="h-4 w-4" />,
};

export function Header({ activeSection, onNavigate }: HeaderProps) {
  const activeItem =
    NAV_ITEMS.find((item) => item.id === activeSection) ?? NAV_ITEMS[0];

  return (
    <header className="sticky top-0 z-30 border-b border-gray-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-gray-900"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white shadow-xs">
            <WrenchLogo className="h-5 w-5" />
          </span>
          <span>Mendora</span>
        </button>

        {/* Mobile current section indicator */}
        <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700 md:hidden">
          {NAV_ICONS[activeSection]}
          <span>{activeItem.shortLabel}</span>
        </span>

        {/* Desktop top navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-2xl bg-gray-100/80 p-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = item.id === activeSection;
            const isAdd = item.id === 'add';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                aria-label={item.label}
                className={`inline-flex h-9 items-center gap-1.5 rounded-xl px-3 text-sm font-medium transition ${
                  isActive
                    ? 'bg-white text-brand-700 shadow-xs'
                    : isAdd
                      ? 'text-brand-700 hover:bg-brand-50'
                      : 'text-gray-600 hover:bg-white/70 hover:text-gray-900'
                }`}
              >
                {NAV_ICONS[item.id]}
                <span className="hidden lg:inline">{item.label}</span>
                <span className="lg:hidden">{item.shortLabel}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
