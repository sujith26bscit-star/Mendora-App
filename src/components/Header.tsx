import type { ReactNode } from 'react';
import type { AuthUser } from '../types/auth';
import { NAV_ITEMS, type AppSection } from '../types/navigation';
import {
  BookOpenIcon,
  CompassIcon,
  HomeIcon,
  PlusIcon,
  ShieldIcon,
  UserIcon,
  WrenchLogo,
} from './Icons';

interface HeaderProps {
  activeSection: AppSection;
  user: AuthUser | null;
  adminAlertCount: number;
  onNavigate: (section: AppSection) => void;
  onOpenAuth: () => void;
}

const NAV_ICONS: Record<AppSection, ReactNode> = {
  home: <HomeIcon className="h-4 w-4" />,
  explore: <CompassIcon className="h-4 w-4" />,
  add: <PlusIcon className="h-4 w-4" />,
  guides: <BookOpenIcon className="h-4 w-4" />,
  profile: <UserIcon className="h-4 w-4" />,
  admin: <ShieldIcon className="h-4 w-4" />,
};

export function Header({
  activeSection,
  user,
  adminAlertCount,
  onNavigate,
  onOpenAuth,
}: HeaderProps) {
  const activeItem =
    NAV_ITEMS.find((item) => item.id === activeSection) ?? {
      id: 'admin' as AppSection,
      label: 'Admin',
      shortLabel: 'Admin',
    };

  return (
    <header className="sticky top-0 z-30 border-b border-gray-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex shrink-0 items-center gap-2.5 text-lg font-bold tracking-tight text-gray-900"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white shadow-xs">
            <WrenchLogo className="h-5 w-5" />
          </span>
          <span>Mendora</span>
        </button>

        {/* Mobile current section indicator / quick auth & admin */}
        <div className="flex items-center gap-1.5 md:hidden">
          <button
            type="button"
            onClick={() => onNavigate('admin')}
            aria-label="Open admin dashboard"
            className={`relative inline-flex h-8 w-8 items-center justify-center rounded-full border transition ${
              activeSection === 'admin'
                ? 'border-brand-600 bg-brand-600 text-white'
                : 'border-gray-200 bg-white text-gray-600 hover:border-brand-200 hover:text-brand-700'
            }`}
          >
            <ShieldIcon className="h-4 w-4" />
            {adminAlertCount > 0 && activeSection !== 'admin' && (
              <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white" />
            )}
          </button>
          {!user && activeSection !== 'profile' && activeSection !== 'admin' && (
            <button
              type="button"
              onClick={onOpenAuth}
              className="inline-flex h-8 items-center rounded-full bg-brand-600 px-3 text-xs font-semibold text-white transition hover:bg-brand-700"
            >
              Log in
            </button>
          )}
          <span className="inline-flex h-8 items-center gap-1.5 rounded-full bg-gray-100 px-3 text-xs font-medium text-gray-700">
            {NAV_ICONS[activeSection]}
            <span>{activeItem.shortLabel}</span>
          </span>
        </div>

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

        {/* Desktop admin & auth actions */}
        <div className="hidden shrink-0 items-center gap-2 md:flex">
          <button
            type="button"
            onClick={() => onNavigate('admin')}
            aria-current={activeSection === 'admin' ? 'page' : undefined}
            className={`relative inline-flex h-9 items-center gap-1.5 rounded-xl px-3 text-xs font-semibold transition ${
              activeSection === 'admin'
                ? 'bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-200'
                : 'border border-gray-200 bg-white text-gray-600 hover:border-brand-200 hover:bg-brand-50/50 hover:text-brand-700'
            }`}
          >
            <ShieldIcon className="h-3.5 w-3.5" />
            <span>Admin</span>
            {adminAlertCount > 0 && (
              <span className="rounded-full bg-red-600 px-1.5 py-0.5 text-[10px] leading-none font-bold text-white">
                {adminAlertCount}
              </span>
            )}
          </button>

          {user ? (
            <button
              type="button"
              onClick={() => onNavigate('profile')}
              className="inline-flex h-9 items-center gap-2 rounded-xl border border-gray-200 bg-white pr-3 pl-1.5 text-xs font-semibold text-gray-800 transition hover:border-brand-200 hover:bg-brand-50/50"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-brand-600 text-[11px] font-bold text-white">
                {user.name.trim().charAt(0).toUpperCase() || 'M'}
              </span>
              <span className="max-w-[100px] truncate">{user.name}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="inline-flex h-9 items-center rounded-xl bg-brand-600 px-4 text-xs font-semibold text-white shadow-xs transition hover:bg-brand-700"
            >
              Log in
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
