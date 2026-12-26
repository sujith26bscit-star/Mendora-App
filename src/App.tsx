import { useMemo, useState, type ReactNode } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import {
  BikeIcon,
  CheckBadgeIcon,
  CloseIcon,
  CpuIcon,
  GridIcon,
  HeartIcon,
  HomeIcon,
  LayersIcon,
  MessageIcon,
  ScissorsIcon,
  SearchIcon,
} from './components/Icons';
import { RepairCard } from './components/RepairCard';
import { REPAIR_CATEGORIES, SAMPLE_RECOMMENDATIONS } from './data/repairs';
import type { RepairCategory } from './types/repair';

const CATEGORY_ICONS: Record<RepairCategory, ReactNode> = {
  All: <GridIcon />,
  Electronics: <CpuIcon />,
  Appliances: <HomeIcon />,
  'Clothing & Shoes': <ScissorsIcon />,
  Bicycles: <BikeIcon />,
  Furniture: <LayersIcon />,
};

export default function App() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<RepairCategory>('All');

  const verifiedCount = useMemo(
    () => SAMPLE_RECOMMENDATIONS.filter((item) => item.verified).length,
    []
  );

  const neighborhoodCount = useMemo(
    () => new Set(SAMPLE_RECOMMENDATIONS.map((item) => item.neighborhood)).size,
    []
  );

  const filteredRecommendations = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return SAMPLE_RECOMMENDATIONS.filter((item) => {
      const matchesCategory =
        activeCategory === 'All' || item.category === activeCategory;
      const matchesQuery =
        normalized.length === 0 ||
        item.name.toLowerCase().includes(normalized) ||
        item.neighborhood.toLowerCase().includes(normalized) ||
        item.summary.toLowerCase().includes(normalized) ||
        item.category.toLowerCase().includes(normalized);

      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  return (
    <div id="top" className="flex min-h-screen flex-col bg-gray-50">
      <Header />

      <main className="flex-1">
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

            <div className="mt-6 flex h-12 max-w-xl items-center rounded-2xl border border-gray-200 bg-gray-50 px-4 transition focus-within:border-brand-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-brand-50">
              <SearchIcon className="h-4 w-4 shrink-0 text-gray-400" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search shop, neighborhood, or repair type..."
                aria-label="Search repair recommendations"
                className="ml-2.5 w-full bg-transparent text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none"
              />
              {query.length > 0 && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="ml-2 rounded-lg p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
                  aria-label="Clear search"
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="no-scrollbar -mx-4 mt-5 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
              {REPAIR_CATEGORIES.map((category) => {
                const isActive = category === activeCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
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

            <div className="mt-6 flex flex-wrap gap-2 text-xs text-gray-500">
              <span className="rounded-xl bg-gray-100 px-3 py-1.5">
                <strong className="font-semibold text-gray-800">
                  {SAMPLE_RECOMMENDATIONS.length}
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

        <section
          id="recommendations"
          className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12"
        >
          <div className="mb-5 flex items-center justify-between gap-4">
            <h2 className="text-lg font-semibold tracking-tight text-gray-900 sm:text-xl">
              Recommended nearby
            </h2>
            <span className="rounded-full bg-gray-200/70 px-3 py-1 text-xs font-medium text-gray-600">
              {filteredRecommendations.length}{' '}
              {filteredRecommendations.length === 1 ? 'listing' : 'listings'}
            </span>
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
                  setQuery('');
                  setActiveCategory('All');
                }}
                className="mt-4 inline-flex h-10 items-center rounded-full bg-brand-600 px-5 text-xs font-semibold text-white transition hover:bg-brand-700"
              >
                Clear filters
              </button>
            </div>
          )}
        </section>

        <section
          id="how-it-works"
          className="border-t border-gray-200 bg-gray-100/70"
        >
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
      </main>

      <Footer />
    </div>
  );
}
