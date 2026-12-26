import { useMemo, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { SearchIcon } from './components/Icons';
import { RepairCard } from './components/RepairCard';
import { REPAIR_CATEGORIES, SAMPLE_RECOMMENDATIONS } from './data/repairs';
import type { RepairCategory } from './types/repair';

export default function App() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<RepairCategory>('All');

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
    <div id="top" className="flex min-h-screen flex-col bg-stone-50">
      <Header />

      <main className="flex-1">
        <section className="border-b border-stone-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">
                Community repair directory
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
                Find trusted local repair spots near you
              </h1>
              <p className="mt-3 text-base text-stone-600">
                Discover honest technicians, tailors, and workshops recommended by
                neighbors—so good things stay in use longer.
              </p>
            </div>

            <div className="mt-7 flex max-w-xl items-center rounded-xl border border-stone-300 bg-stone-50 px-3.5 py-2.5 focus-within:border-brand-600 focus-within:bg-white focus-within:ring-2 focus-within:ring-brand-600/20">
              <SearchIcon className="h-4 w-4 shrink-0 text-stone-400" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search shop, neighborhood, or repair type..."
                aria-label="Search repair recommendations"
                className="ml-2.5 w-full bg-transparent text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none"
              />
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {REPAIR_CATEGORIES.map((category) => {
                const isActive = category === activeCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                      isActive
                        ? 'bg-brand-700 text-white shadow-sm'
                        : 'border border-stone-200 bg-white text-stone-600 hover:border-stone-300 hover:text-stone-900'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="recommendations"
          className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12"
        >
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <h2 className="text-xl font-semibold text-stone-900">
              Recommended nearby
            </h2>
            <p className="text-xs text-stone-500">
              {filteredRecommendations.length}{' '}
              {filteredRecommendations.length === 1 ? 'listing' : 'listings'}
            </p>
          </div>

          {filteredRecommendations.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredRecommendations.map((recommendation) => (
                <RepairCard
                  key={recommendation.id}
                  recommendation={recommendation}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-stone-300 bg-white px-6 py-12 text-center">
              <p className="text-sm font-medium text-stone-800">
                No repair recommendations match your search.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveCategory('All');
                }}
                className="mt-3 text-xs font-semibold text-brand-700 hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}
        </section>

        <section
          id="how-it-works"
          className="border-t border-stone-200 bg-stone-100/70"
        >
          <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:grid-cols-3 sm:px-6">
            <div>
              <h3 className="text-sm font-semibold text-stone-900">
                1. Search locally
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-stone-600">
                Browse vetted repair shops by category and neighborhood.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-stone-900">
                2. Read real tips
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-stone-600">
                See turnaround times and short notes from people who used them.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-stone-900">
                3. Keep things going
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-stone-600">
                Extend the life of everyday items and support small workshops.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
