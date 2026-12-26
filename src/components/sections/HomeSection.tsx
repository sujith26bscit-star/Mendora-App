import { useMemo, useState, type FormEvent } from 'react';
import { REPAIR_CATEGORIES } from '../../data/repairs';
import type { AuthUser } from '../../types/auth';
import type { AppSection } from '../../types/navigation';
import type { RepairCategory, RepairRecommendation } from '../../types/repair';
import { CATEGORY_DESCRIPTIONS, CATEGORY_ICONS } from '../categoryIcons';
import {
  ArrowRightIcon,
  CheckBadgeIcon,
  ClockIcon,
  MapPinIcon,
  PlusIcon,
  SearchIcon,
  StarIcon,
  TrendingUpIcon,
} from '../Icons';
import { RepairCard } from '../RepairCard';

const QUICK_SEARCHES = [
  'Battery replacement',
  'Leak repair',
  'Drain pump',
  'Whitefield',
];

interface HomeSectionProps {
  user: AuthUser | null;
  recommendations: RepairRecommendation[];
  savedIds: string[];
  onNavigate: (section: AppSection) => void;
  onSelectCategory: (category: RepairCategory) => void;
  onSearch: (query: string) => void;
  onToggleSave: (id: string) => void;
  onSelectRecommendation: (id: string) => void;
}

export function HomeSection({
  user,
  recommendations,
  savedIds,
  onNavigate,
  onSelectCategory,
  onSearch,
  onToggleSave,
  onSelectRecommendation,
}: HomeSectionProps) {
  const [searchInput, setSearchInput] = useState('');

  const verifiedCount = useMemo(
    () => recommendations.filter((item) => item.verified).length,
    [recommendations]
  );

  const neighborhoodCount = useMemo(
    () => new Set(recommendations.map((item) => item.neighborhood)).size,
    [recommendations]
  );

  const categoryCounts = useMemo(() => {
    const counts = new Map<RepairCategory, number>();
    for (const item of recommendations) {
      counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
    }
    return counts;
  }, [recommendations]);

  const popularRepairs = useMemo(
    () =>
      [...recommendations]
        .sort((a, b) => b.reviewCount - a.reviewCount || b.rating - a.rating)
        .slice(0, 3),
    [recommendations]
  );

  const recentRecommendations = useMemo(
    () => recommendations.slice(0, 3),
    [recommendations]
  );

  const browseCategories = REPAIR_CATEGORIES.filter((cat) => cat !== 'All');
  const firstName = user?.name.trim().split(' ')[0];

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch(searchInput.trim());
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-6 sm:space-y-10 sm:px-6 sm:py-10">
      {/* Welcome & search dashboard card */}
      <section className="rounded-3xl border border-gray-200 bg-white p-5 shadow-xs sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 ring-1 ring-inset ring-brand-100">
              <CheckBadgeIcon className="h-3.5 w-3.5" />
              Repair Better, Together.
            </span>
            <h1 className="mt-3 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              {firstName ? `Welcome back, ${firstName}` : 'Welcome to Mendora'}
            </h1>
            <p className="mt-1.5 text-sm leading-relaxed text-gray-600 sm:text-base">
              Find trusted local technicians, tailors, and workshops recommended
              by your community.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('add')}
            className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 self-start rounded-xl bg-brand-600 px-4 text-xs font-semibold text-white shadow-xs transition hover:bg-brand-700"
          >
            <PlusIcon className="h-4 w-4" />
            <span>Add recommendation</span>
          </button>
        </div>

        <form onSubmit={handleSearchSubmit} className="mt-6 flex flex-col gap-2.5 sm:flex-row">
          <div className="flex h-12 flex-1 items-center rounded-2xl border border-gray-200 bg-gray-50 px-4 transition focus-within:border-brand-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-brand-50">
            <SearchIcon className="h-4 w-4 shrink-0 text-gray-400" />
            <input
              type="search"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search by title, repair type, category, or location..."
              aria-label="Search by title, repair type, category, or location"
              className="ml-2.5 w-full bg-transparent text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-2xl bg-brand-600 px-6 text-sm font-semibold text-white shadow-xs transition hover:bg-brand-700"
          >
            <span>Search</span>
            <ArrowRightIcon className="h-4 w-4" />
          </button>
        </form>

        <div className="mt-3.5 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-gray-400">Popular searches:</span>
          {QUICK_SEARCHES.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => onSearch(term)}
              className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600 transition hover:bg-brand-50 hover:text-brand-700"
            >
              {term}
            </button>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-3 gap-2.5 border-t border-gray-100 pt-5 sm:gap-4">
          <div className="rounded-2xl bg-gray-50 px-3 py-3 text-center sm:px-4 sm:text-left">
            <p className="text-lg font-bold text-gray-900 sm:text-xl">
              {recommendations.length}
            </p>
            <p className="text-[11px] font-medium text-gray-500 sm:text-xs">
              Local shops
            </p>
          </div>
          <div className="rounded-2xl bg-brand-50 px-3 py-3 text-center sm:px-4 sm:text-left">
            <p className="text-lg font-bold text-brand-700 sm:text-xl">
              {verifiedCount}
            </p>
            <p className="text-[11px] font-medium text-brand-700/80 sm:text-xs">
              Verified picks
            </p>
          </div>
          <div className="rounded-2xl bg-gray-50 px-3 py-3 text-center sm:px-4 sm:text-left">
            <p className="text-lg font-bold text-gray-900 sm:text-xl">
              {neighborhoodCount}
            </p>
            <p className="text-[11px] font-medium text-gray-500 sm:text-xs">
              Areas covered
            </p>
          </div>
        </div>
      </section>

      {/* Category shortcuts */}
      <section>
        <div className="mb-3.5 flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold tracking-tight text-gray-900">
            Repair categories
          </h2>
          <button
            type="button"
            onClick={() => onSelectCategory('All')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-brand-700 hover:text-brand-800"
          >
            <span>All categories</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {browseCategories.map((category) => {
            const count = categoryCounts.get(category) ?? 0;
            const shopCategory = category as Exclude<RepairCategory, 'All'>;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className="group flex h-full flex-col justify-between rounded-2xl border border-gray-200 bg-white p-4 text-left shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md focus:outline-none focus:ring-4 focus:ring-brand-50"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                    {CATEGORY_ICONS[category]}
                  </span>
                  <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-[11px] font-medium text-gray-600">
                    {count} {count === 1 ? 'shop' : 'shops'}
                  </span>
                </div>

                <div className="mt-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-gray-900 group-hover:text-brand-700">
                      {category}
                    </h3>
                    <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 text-gray-300 transition group-hover:translate-x-0.5 group-hover:text-brand-600" />
                  </div>
                  <p className="mt-0.5 text-xs text-gray-500">
                    {CATEGORY_DESCRIPTIONS[shopCategory]}
                  </p>
                </div>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => onSelectCategory('All')}
            className="group flex h-full flex-col justify-between rounded-2xl border border-dashed border-brand-200 bg-brand-50/50 p-4 text-left transition duration-200 hover:-translate-y-0.5 hover:border-brand-400 hover:bg-brand-50 focus:outline-none focus:ring-4 focus:ring-brand-50"
          >
            <div className="flex items-start justify-between gap-2">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white shadow-xs">
                {CATEGORY_ICONS.All}
              </span>
              <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-brand-700 ring-1 ring-inset ring-brand-100">
                {recommendations.length} total
              </span>
            </div>

            <div className="mt-3.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-brand-800">
                  Browse all
                </h3>
                <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 text-brand-500 transition group-hover:translate-x-0.5 group-hover:text-brand-700" />
              </div>
              <p className="mt-0.5 text-xs text-brand-700/80">
                View every local listing
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* Popular repairs */}
      <section>
        <div className="mb-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <TrendingUpIcon className="h-4 w-4" />
            </span>
            <h2 className="text-lg font-semibold tracking-tight text-gray-900">
              Popular repairs
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('explore')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-brand-700 hover:text-brand-800"
          >
            <span>Explore</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
          {popularRepairs.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectRecommendation(item.id)}
              className="flex flex-col rounded-2xl border border-gray-200 bg-white p-4 text-left shadow-xs transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-2.5 py-0.5 text-[11px] font-semibold text-gray-600">
                  #{index + 1} · {item.category}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-700">
                  <StarIcon className="h-3.5 w-3.5 text-brand-600" />
                  {item.rating.toFixed(1)}
                </span>
              </div>

              <h3 className="mt-3 text-sm font-semibold text-gray-900 sm:text-base">
                {item.name}
              </h3>

              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500">
                <span className="inline-flex items-center gap-1">
                  <MapPinIcon className="h-3.5 w-3.5 text-gray-400" />
                  {item.neighborhood}
                </span>
                <span className="inline-flex items-center gap-1">
                  <ClockIcon className="h-3.5 w-3.5 text-gray-400" />
                  {item.turnaround}
                </span>
              </div>

              <p className="mt-3 border-t border-gray-100 pt-2.5 text-xs font-medium text-brand-700">
                {item.reviewCount} community reviews
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Recent recommendations */}
      <section>
        <div className="mb-3.5 flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold tracking-tight text-gray-900">
            Recent recommendations
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('explore')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-brand-700 hover:text-brand-800"
          >
            <span>View all</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {recentRecommendations.map((recommendation) => (
            <RepairCard
              key={recommendation.id}
              recommendation={recommendation}
              isSaved={savedIds.includes(recommendation.id)}
              onToggleSave={onToggleSave}
              onSelect={onSelectRecommendation}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
