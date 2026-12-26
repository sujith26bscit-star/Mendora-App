import type { ReactNode } from 'react';
import { NAV_ITEMS, type AppSection } from '../types/navigation';
import {
  BookOpenIcon,
  CompassIcon,
  HomeIcon,
  PlusIcon,
  UserIcon,
} from './Icons';

interface BottomNavProps {
  activeSection: AppSection;
  onNavigate: (section: AppSection) => void;
}

const BOTTOM_ICONS: Record<Exclude<AppSection, 'admin'>, ReactNode> = {
  home: <HomeIcon className="h-5 w-5" />,
  explore: <CompassIcon className="h-5 w-5" />,
  add: <PlusIcon className="h-5 w-5" />,
  guides: <BookOpenIcon className="h-5 w-5" />,
  profile: <UserIcon className="h-5 w-5" />,
};

export function BottomNav({ activeSection, onNavigate }: BottomNavProps) {
  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-gray-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
    >
      <div className="mx-auto grid max-w-lg grid-cols-5 px-1.5 py-1.5">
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
              className={`flex min-h-[56px] flex-col items-center justify-center gap-1 rounded-2xl px-1 transition ${
                isActive ? 'text-brand-700' : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              <span
                className={`flex h-8 w-10 items-center justify-center rounded-xl transition ${
                  isAdd
                    ? isActive
                      ? 'bg-brand-700 text-white shadow-xs'
                      : 'bg-brand-600 text-white shadow-xs'
                    : isActive
                      ? 'bg-brand-50 text-brand-700'
                      : 'bg-transparent'
                }`}
              >
                {BOTTOM_ICONS[item.id]}
              </span>
              <span
                className={`text-[11px] leading-none ${
                  isActive ? 'font-semibold' : 'font-medium'
                }`}
              >
                {item.shortLabel}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
