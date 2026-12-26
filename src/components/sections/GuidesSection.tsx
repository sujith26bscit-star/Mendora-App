import { useMemo, useState } from 'react';
import { REPAIR_GUIDES } from '../../data/guides';
import { REPAIR_CATEGORIES } from '../../data/repairs';
import type { RepairCategory } from '../../types/repair';
import { CATEGORY_ICONS } from '../categoryIcons';
import {
  ArrowRightIcon,
  BookOpenIcon,
  CheckBadgeIcon,
  ClockIcon,
  CloseIcon,
  SearchIcon,
  ShieldIcon,
} from '../Icons';

interface GuidesSectionProps {
  completedGuideIds: string[];
  completedSteps: Record<string, number[]>;
  onSelectGuide: (guideId: string) => void;
}

export function GuidesSection({
  completedGuideIds,
  completedSteps,
  onSelectGuide,
}: GuidesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<RepairCategory>('All');
  const [query, setQuery] = useState('');

  const filteredGuides = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return REPAIR_GUIDES.filter((guide) => {
      const matchesCategory =
        activeCategory === 'All' || guide.category === activeCategory;
      const matchesQuery =
        normalized.length === 0 ||
        guide.title.toLowerCase().includes(normalized) ||
        guide.category.toLowerCase().includes(normalized) ||
        guide.summary.toLowerCase().includes(normalized) ||
        guide.toolsNeeded.some((tool) =>
          tool.toLowerCase().includes(normalized)
        );
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  return (
    <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      <div className="rounded-3xl border border-gray-200 bg-white p-5 shadow-xs sm:p-7">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
              <BookOpenIcon className="h-5 w-5" />
            </span>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">
                Repair guides
              </h1>
              <p className="text-xs text-gray-600 sm:text-sm">
                Step-by-step tutorials with required tools, safety precautions, and progress tracking.
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-brand-50 px-3.5 py-1.5 text-xs font-semibold text-brand-700 ring-1 ring-inset ring-brand-100 sm:self-center">
            <CheckBadgeIcon className="h-4 w-4 text-brand-600" />
            {completedGuideIds.length} of {REPAIR_GUIDES.length} completed
          </span>
        </div>

        <div className="mt-5 flex h-12 max-w-xl items-center rounded-2xl border border-gray-200 bg-gray-50 px-4 transition focus-within:border-brand-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-brand-50">
          <SearchIcon className="h-4 w-4 shrink-0 text-gray-400" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search tutorials, tools, or repair topics..."
            aria-label="Search repair guides"
            className="ml-2.5 w-full bg-transparent text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none"
          />
          {query.length > 0 && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="ml-2 rounded-lg p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
              aria-label="Clear guide search"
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
      </div>

      <div className="mt-6 mb-4 flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold tracking-tight text-gray-900 sm:text-lg">
          {activeCategory === 'All' ? 'All tutorials' : `${activeCategory} guides`}
        </h2>
        <span className="rounded-full bg-gray-200/70 px-3 py-1 text-xs font-medium text-gray-600">
          {filteredGuides.length} {filteredGuides.length === 1 ? 'guide' : 'guides'}
        </span>
      </div>

      {filteredGuides.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
          {filteredGuides.map((guide) => {
            const doneCount = (completedSteps[guide.id] ?? []).length;
            const isCompleted = completedGuideIds.includes(guide.id);
            const statusText = isCompleted
              ? 'Completed'
              : doneCount > 0
                ? `${doneCount}/${guide.steps.length} steps`
                : 'Not started';

            return (
              <button
                key={guide.id}
                type="button"
                onClick={() => onSelectGuide(guide.id)}
                className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-5 text-left shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md focus:outline-none focus:ring-4 focus:ring-brand-50"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700 ring-1 ring-inset ring-brand-100">
                    {CATEGORY_ICONS[guide.category]}
                    <span>{guide.category}</span>
                  </span>

                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      isCompleted
                        ? 'bg-brand-600 text-white'
                        : doneCount > 0
                          ? 'bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-200'
                          : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {isCompleted && <CheckBadgeIcon className="h-3 w-3" />}
                    <span>{statusText}</span>
                  </span>
                </div>

                <h3 className="mt-4 text-base font-semibold text-gray-900 group-hover:text-brand-700 sm:text-lg">
                  {guide.title}
                </h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-gray-600">
                  {guide.summary}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-gray-500">
                  <span className="inline-flex items-center gap-1">
                    <ClockIcon className="h-3.5 w-3.5 text-gray-400" />
                    {guide.readTime}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <ShieldIcon className="h-3.5 w-3.5 text-brand-600" />
                    {guide.safetyTips.length} precautions
                  </span>
                  <span>{guide.toolsNeeded.length} tools</span>
                  <span>{guide.difficulty}</span>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3.5 text-xs font-semibold text-brand-700">
                  <span>
                    {isCompleted
                      ? 'Review guide'
                      : doneCount > 0
                        ? 'Continue guide'
                        : 'Open guide'}
                  </span>
                  <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-12 text-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
            <BookOpenIcon className="h-5 w-5" />
          </span>
          <p className="mt-3 text-sm font-semibold text-gray-900">
            No repair guides match your search
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setActiveCategory('All');
            }}
            className="mt-4 inline-flex h-10 items-center rounded-full bg-brand-600 px-5 text-xs font-semibold text-white transition hover:bg-brand-700"
          >
            Show all guides
          </button>
        </div>
      )}
    </section>
  );
}
