import { useMemo } from 'react';
import { REPAIR_CATEGORIES } from '../../data/repairs';
import type { AppSection } from '../../types/navigation';
import type { RepairCategory, RepairRecommendation } from '../../types/repair';
import { CATEGORY_ICONS } from '../categoryIcons';
import {
  ArrowRightIcon,
  CheckBadgeIcon,
  HeartIcon,
  MessageIcon,
  PlusIcon,
  SearchIcon,
} from '../Icons';
import { RepairCard } from '../RepairCard';

interface HomeSectionProps {
  recommendations: RepairRecommendation[];
  onNavigate: (section: AppSection) => void;
  onSelectCategory: (category: RepairCategory) => void;
}

export function HomeSection({
  recommendations,
  onNavigate,
  onSelectCategory,
}: HomeSectionProps) {
  const verifiedCount = useMemo(
    () => recommendations.filter((item) => item.verified).length,
    [recommendations]
  );

  const neighborhoodCount = useMemo(
    () => new Set(recommendations.map((item) => item.neighborhood)).size,
    [recommendations]
  );

  const featured = useMemo(() => recommendations.slice(0, 3), [recommendations]);

  const browseCategories = REPAIR_CATEGORIES.filter((cat) => cat !== 'All');

  return (
    <>
      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-14">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 ring-1 ring-inset ring-brand-100">
              <CheckBadgeIcon className="h-3.5 w-3.5" />
              Community repair directory
            </span>
            <h1 className="mt-3 text-2xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Find trusted local repair spots near you
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-gray-600 sm:text-base">
              Discover honest technicians, tailors, and workshops recommended by
              neighbors—so good things stay in use longer.
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => onNavigate('explore')}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl bg-brand-600 px-5 text-sm font-semibold text-white shadow-xs transition hover:bg-brand-700"
            >
              <SearchIcon className="h-4 w-4" />
              <span>Explore shops</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('add')}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl border border-gray-200 bg-white px-5 text-sm font-semibold text-gray-700 transition hover:border-brand-200 hover:bg-brand-50/60 hover:text-brand-700"
            >
              <PlusIcon className="h-4 w-4" />
              <span>Add recommendation</span>
            </button>
          </div>

          <div className="mt-6 flex flex-wrap gap-2 text-xs text-gray-500">
            <span className="rounded-xl bg-gray-100 px-3 py-1.5">
              <strong className="font-semibold text-gray-800">
                {recommendations.length}
              </strong>{' '}
              shops listed
            </span>
            <span className="rounded-xl bg-gray-100 px-3 py-1.5">
              <strong className="font-semibold text-brand-700">
                {verifiedCount}
              </strong>{' '}
              verified
            </span>
            <span className="rounded-xl bg-gray-100 px-3 py-1.5">
              <strong className="font-semibold text-gray-800">
                {neighborhoodCount}
              </strong>{' '}
              neighborhoods
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-10">
        <h2 className="text-base font-semibold tracking-tight text-gray-900 sm:text-lg">
          Browse by category
        </h2>
        <div className="no-scrollbar -mx-4 mt-3 flex gap-2.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-5">
          {browseCategories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => onSelectCategory(category)}
              className="flex h-12 shrink-0 items-center gap-2.5 rounded-2xl border border-gray-200 bg-white px-4 text-left text-xs font-medium text-gray-700 shadow-xs transition hover:border-brand-200 hover:bg-brand-50/50 hover:text-brand-700 sm:h-14"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                {CATEGORY_ICONS[category]}
              </span>
              <span className="whitespace-nowrap">{category}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold tracking-tight text-gray-900 sm:text-xl">
            Featured nearby
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('explore')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-brand-700 transition hover:text-brand-800"
          >
            <span>View all</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {featured.map((recommendation) => (
            <RepairCard
              key={recommendation.id}
              recommendation={recommendation}
            />
          ))}
        </div>
      </section>

      <section className="border-t border-gray-200 bg-gray-100/70">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
          <h2 className="text-lg font-semibold tracking-tight text-gray-900 sm:text-xl">
            How Mendora works
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xs">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <SearchIcon className="h-5 w-5" />
              </span>
              <h3 className="mt-3.5 text-sm font-semibold text-gray-900">
                Search locally
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-gray-600">
                Filter trusted repair workshops by category and neighborhood.
              </p>
            </div>
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xs">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <MessageIcon className="h-5 w-5" />
              </span>
              <h3 className="mt-3.5 text-sm font-semibold text-gray-900">
                Read real tips
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-gray-600">
                Check turnaround times and concise notes from neighbors.
              </p>
            </div>
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xs">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <HeartIcon className="h-5 w-5" />
              </span>
              <h3 className="mt-3.5 text-sm font-semibold text-gray-900">
                Keep things going
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-gray-600">
                Extend the life of everyday items and back small shops.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
