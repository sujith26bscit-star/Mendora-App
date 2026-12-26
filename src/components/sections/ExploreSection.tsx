import { useMemo, useState } from 'react';
import { REPAIR_CATEGORIES } from '../../data/repairs';
import type { RepairCategory, RepairRecommendation } from '../../types/repair';
import { CATEGORY_ICONS } from '../categoryIcons';
import { CloseIcon, SearchIcon } from '../Icons';
import { RepairCard } from '../RepairCard';

type SortOption = 'recent' | 'rating' | 'reviews';

interface ExploreSectionProps {
  recommendations: RepairRecommendation[];
  activeCategory: RepairCategory;
  query: string;
  onCategoryChange: (category: RepairCategory) => void;
  onQueryChange: (query: string) => void;
}

export function ExploreSection({
  recommendations,
  activeCategory,
  query,
  onCategoryChange,
  onQueryChange,
}: ExploreSectionProps) {
  const [sortBy, setSortBy] = useState<SortOption>('recent');

  const filteredRecommendations = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    const filtered = recommendations.filter((item) => {
      const matchesCategory =
        activeCategory === 'All' || item.category === activeCategory;
      const matchesQuery =
        normalized.length === 0 ||
        item.title.toLowerCase().includes(normalized) ||
        item.name.toLowerCase().includes(normalized) ||
        item.neighborhood.toLowerCase().includes(normalized) ||
        item.summary.toLowerCase().includes(normalized) ||
        item.category.toLowerCase().includes(normalized) ||
        item.recommendedBy.toLowerCase().includes(normalized);

      return matchesCategory && matchesQuery;
    });

    if (sortBy === 'rating') {
      return [...filtered].sort(
        (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount
      );
    }
    if (sortBy === 'reviews') {
      return [...filtered].sort(
        (a, b) => b.reviewCount - a.reviewCount || b.rating - a.rating
      );
    }
    return filtered;
  }, [activeCategory, query, recommendations, sortBy]);

  const hasActiveFilters = activeCategory !== 'All' || query.trim().length > 0;

  return (
    <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      <div className="rounded-3xl border border-gray-200 bg-white p-5 shadow-xs sm:p-7">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">
              Explore repair recommendations
            </h1>
            <p className="mt-1 text-sm text-gray-600">
              Browse community-shared repairs by category, location, or keyword.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="explore-sort"
              className="shrink-0 text-xs font-medium text-gray-500"
            >
              Sort by
            </label>
            <select
              id="explore-sort"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as SortOption)}
              className="h-9 rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs font-medium text-gray-800 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-50"
            >
              <option value="recent">Most recent</option>
              <option value="rating">Highest rated</option>
              <option value="reviews">Most reviewed</option>
            </select>
          </div>
        </div>

        <div className="mt-5 flex h-12 max-w-xl items-center rounded-2xl border border-gray-200 bg-gray-50 px-4 transition focus-within:border-brand-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-brand-50">
          <SearchIcon className="h-4 w-4 shrink-0 text-gray-400" />
          <input
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search repair, shop, location, or contributor..."
            aria-label="Search repair recommendations"
            className="ml-2.5 w-full bg-transparent text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none"
          />
          {query.length > 0 && (
            <button
              type="button"
              onClick={() => onQueryChange('')}
              className="ml-2 rounded-lg p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
              aria-label="Clear search"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="no-scrollbar -mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
          {REPAIR_CATEGORIES.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onCategoryChange(category)}
                className={`inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full px-4 text-xs font-medium transition ${
                  isActive
                    ? 'bg-brand-600 text-white shadow-xs'
                    : 'border border-gray-200 bg-white text-gray-600 hover:border-brand-200 hover:bg-brand-50/60 hover:text-brand-700'
                }`}
              >
                {CATEGORY_ICONS[category]}
                <span>{category}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <h2 className="text-base font-semibold tracking-tight text-gray-900 sm:text-lg">
            {activeCategory === 'All' ? 'All recommendations' : activeCategory}
          </h2>
          <span className="rounded-full bg-gray-200/70 px-3 py-1 text-xs font-medium text-gray-600">
            {filteredRecommendations.length}{' '}
            {filteredRecommendations.length === 1 ? 'result' : 'results'}
          </span>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={() => {
              onQueryChange('');
              onCategoryChange('All');
            }}
            className="text-xs font-semibold text-brand-700 hover:underline"
          >
            Reset filters
          </button>
        )}
      </div>

      {filteredRecommendations.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {filteredRecommendations.map((recommendation) => (
            <RepairCard
              key={recommendation.id}
              recommendation={recommendation}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-12 text-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
            <SearchIcon className="h-5 w-5" />
          </span>
          <p className="mt-3 text-sm font-semibold text-gray-900">
            No repair recommendations match your search
          </p>
          <p className="mt-1 text-xs text-gray-500">
            Try another keyword or reset the active category filter.
          </p>
          <button
            type="button"
            onClick={() => {
              onQueryChange('');
              onCategoryChange('All');
            }}
            className="mt-4 inline-flex h-10 items-center rounded-full bg-brand-600 px-5 text-xs font-semibold text-white transition hover:bg-brand-700"
          >
            Clear filters
          </button>
        </div>
      )}
    </section>
  );
}
