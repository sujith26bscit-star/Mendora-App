import { useMemo, useState } from 'react';
import { REPAIR_CATEGORIES } from '../../data/repairs';
import type {
  RepairCategory,
  RepairRecommendation,
  VoteChoice,
} from '../../types/repair';
import {
  filterRecommendations,
  getLocations,
  getMatchedFields,
  sortRecommendations,
  type SortOption,
} from '../../utils/searchRepairs';
import { CATEGORY_ICONS } from '../categoryIcons';
import {
  BookmarkIcon,
  CloseIcon,
  MapPinIcon,
  SearchIcon,
  StarIcon,
} from '../Icons';
import { RepairCard } from '../RepairCard';

const RATING_OPTIONS = [
  { value: 0, label: 'All ratings' },
  { value: 4, label: '4.0+ stars' },
  { value: 4.5, label: '4.5+ stars' },
  { value: 4.8, label: '4.8+ stars' },
];

interface ExploreSectionProps {
  recommendations: RepairRecommendation[];
  activeCategory: RepairCategory;
  activeLocation: string;
  minRating: number;
  query: string;
  userVotes: Record<string, VoteChoice>;
  savedIds: string[];
  onCategoryChange: (category: RepairCategory) => void;
  onLocationChange: (location: string) => void;
  onMinRatingChange: (minRating: number) => void;
  onQueryChange: (query: string) => void;
  onVote: (id: string, vote: VoteChoice) => void;
  onToggleSave: (id: string) => void;
  onSelectRecommendation: (id: string) => void;
}

export function ExploreSection({
  recommendations,
  activeCategory,
  activeLocation,
  minRating,
  query,
  userVotes,
  savedIds,
  onCategoryChange,
  onLocationChange,
  onMinRatingChange,
  onQueryChange,
  onVote,
  onToggleSave,
  onSelectRecommendation,
}: ExploreSectionProps) {
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [savedOnly, setSavedOnly] = useState(false);

  const locations = useMemo(
    () => getLocations(recommendations),
    [recommendations]
  );

  const filteredRecommendations = useMemo(() => {
    const filtered = filterRecommendations(recommendations, {
      query,
      category: activeCategory,
      location: activeLocation,
      minRating,
    });

    const scoped = savedOnly
      ? filtered.filter((item) => savedIds.includes(item.id))
      : filtered;

    return sortRecommendations(scoped, sortBy);
  }, [
    activeCategory,
    activeLocation,
    minRating,
    query,
    recommendations,
    savedIds,
    savedOnly,
    sortBy,
  ]);

  const hasActiveFilters =
    activeCategory !== 'All' ||
    activeLocation !== 'All' ||
    minRating > 0 ||
    savedOnly ||
    query.trim().length > 0;

  const resetAllFilters = () => {
    onQueryChange('');
    onCategoryChange('All');
    onLocationChange('All');
    onMinRatingChange(0);
    setSavedOnly(false);
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      <div className="rounded-3xl border border-gray-200 bg-white p-5 shadow-xs sm:p-7">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">
              Explore repair recommendations
            </h1>
            <p className="mt-1 text-sm text-gray-600">
              Filter by category, location, and rating — sort by newest or most helpful.
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="flex h-12 flex-1 items-center rounded-2xl border border-gray-200 bg-gray-50 px-4 transition focus-within:border-brand-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-brand-50">
            <SearchIcon className="h-4 w-4 shrink-0 text-gray-400" />
            <input
              type="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Search by title, repair type, category, or location..."
              aria-label="Search by title, repair type, category, or location"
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

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:flex lg:shrink-0 lg:items-center">
            <div className="relative flex items-center">
              <MapPinIcon className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-gray-400" />
              <select
                id="explore-location"
                aria-label="Filter by location"
                value={activeLocation}
                onChange={(event) => onLocationChange(event.target.value)}
                className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 pr-3 pl-8 text-xs font-medium text-gray-800 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-50 lg:w-auto"
              >
                <option value="All">All locations</option>
                {locations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <div className="relative flex items-center">
              <StarIcon className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-brand-600" />
              <select
                id="explore-rating"
                aria-label="Filter by minimum rating"
                value={minRating}
                onChange={(event) =>
                  onMinRatingChange(Number(event.target.value))
                }
                className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 pr-3 pl-8 text-xs font-medium text-gray-800 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-50 lg:w-auto"
              >
                {RATING_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <select
              id="explore-sort"
              aria-label="Sort recommendations"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as SortOption)}
              className="h-10 w-full rounded-xl border border-gray-200 bg-white px-3 text-xs font-semibold text-brand-700 ring-1 ring-inset ring-brand-100 focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-50 lg:w-auto"
            >
              <option value="newest">Sort: Newest</option>
              <option value="helpful">Sort: Most helpful</option>
            </select>

            <button
              type="button"
              onClick={() => setSavedOnly((prev) => !prev)}
              aria-pressed={savedOnly}
              className={`inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-semibold transition ${
                savedOnly
                  ? 'bg-brand-600 text-white shadow-xs'
                  : 'border border-gray-200 bg-white text-gray-700 hover:border-brand-200 hover:bg-brand-50/60 hover:text-brand-700'
              }`}
            >
              <BookmarkIcon className="h-3.5 w-3.5" filled={savedOnly} />
              <span>Saved ({savedIds.length})</span>
            </button>
          </div>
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
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-base font-semibold tracking-tight text-gray-900 sm:text-lg">
            {activeCategory === 'All' ? 'All recommendations' : activeCategory}
          </h2>
          {activeLocation !== 'All' && (
            <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-700 ring-1 ring-inset ring-brand-100">
              <MapPinIcon className="h-3 w-3" />
              {activeLocation}
            </span>
          )}
          {minRating > 0 && (
            <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-700 ring-1 ring-inset ring-brand-100">
              <StarIcon className="h-3 w-3" />
              {minRating.toFixed(1)}+
            </span>
          )}
          <span className="rounded-full bg-gray-200/70 px-3 py-1 text-xs font-medium text-gray-600">
            {filteredRecommendations.length}{' '}
            {filteredRecommendations.length === 1 ? 'result' : 'results'}
          </span>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetAllFilters}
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
              matchedFields={getMatchedFields(recommendation, query)}
              userVote={userVotes[recommendation.id]}
              isSaved={savedIds.includes(recommendation.id)}
              onVote={onVote}
              onToggleSave={onToggleSave}
              onSelect={onSelectRecommendation}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-12 text-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
            <SearchIcon className="h-5 w-5" />
          </span>
          <p className="mt-3 text-sm font-semibold text-gray-900">
            No repair recommendations match your filters
          </p>
          <p className="mt-1 text-xs text-gray-500">
            Try lowering the rating threshold, changing location, or resetting filters.
          </p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="mt-4 inline-flex h-10 items-center rounded-full bg-brand-600 px-5 text-xs font-semibold text-white transition hover:bg-brand-700"
          >
            Clear filters
          </button>
        </div>
      )}
    </section>
  );
}
