import { useMemo, useState } from 'react';
import { REPAIR_GUIDES } from '../../data/guides';
import { REPAIR_CATEGORIES } from '../../data/repairs';
import type { RepairCategory, RepairGuide } from '../../types/repair';
import { CATEGORY_ICONS } from '../categoryIcons';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BookOpenIcon,
  CheckIcon,
  ClockIcon,
  CloseIcon,
  SearchIcon,
  ShieldIcon,
} from '../Icons';

interface GuidesSectionProps {
  onFindShops: (category: RepairCategory) => void;
}

export function GuidesSection({ onFindShops }: GuidesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<RepairCategory>('All');
  const [query, setQuery] = useState('');
  const [selectedGuideId, setSelectedGuideId] = useState<string | null>(null);
  const [completedSteps, setCompletedSteps] = useState<Record<string, number[]>>(
    {}
  );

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

  const selectedGuide: RepairGuide | null = useMemo(
    () => REPAIR_GUIDES.find((guide) => guide.id === selectedGuideId) ?? null,
    [selectedGuideId]
  );

  const toggleStep = (guideId: string, stepIndex: number) => {
    setCompletedSteps((prev) => {
      const current = prev[guideId] ?? [];
      const next = current.includes(stepIndex)
        ? current.filter((idx) => idx !== stepIndex)
        : [...current, stepIndex];
      return { ...prev, [guideId]: next };
    });
  };

  if (selectedGuide) {
    const doneIndices = completedSteps[selectedGuide.id] ?? [];
    const totalSteps = selectedGuide.steps.length;
    const progressPercent =
      totalSteps > 0 ? Math.round((doneIndices.length / totalSteps) * 100) : 0;

    return (
      <section className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-10">
        <button
          type="button"
          onClick={() => setSelectedGuideId(null)}
          className="mb-4 inline-flex h-10 items-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 text-xs font-semibold text-gray-700 shadow-xs transition hover:border-brand-200 hover:bg-brand-50/50 hover:text-brand-700"
        >
          <ArrowLeftIcon className="h-4 w-4" />
          <span>Back to all guides</span>
        </button>

        <article className="rounded-3xl border border-gray-200 bg-white p-5 shadow-xs sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700 ring-1 ring-inset ring-brand-100">
              {CATEGORY_ICONS[selectedGuide.category]}
              <span>{selectedGuide.category}</span>
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-gray-500">
              <ClockIcon className="h-3.5 w-3.5 text-gray-400" />
              {selectedGuide.readTime}
            </span>
            <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600">
              {selectedGuide.difficulty}
            </span>
          </div>

          <h1 className="mt-4 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            {selectedGuide.title}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-gray-600 sm:text-base">
            {selectedGuide.summary}
          </p>

          {/* Tools needed */}
          <div className="mt-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-400">
              Tools needed
            </h2>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {selectedGuide.toolsNeeded.map((tool) => (
                <span
                  key={tool}
                  className="rounded-xl bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-700"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Safety tips callout */}
          <div className="mt-6 rounded-2xl border border-brand-200 bg-brand-50/70 p-4 sm:p-5">
            <div className="flex items-center gap-2 text-brand-800">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white">
                <ShieldIcon className="h-4 w-4" />
              </span>
              <h2 className="text-sm font-bold">Safety tips before you start</h2>
            </div>
            <ul className="mt-3 space-y-2">
              {selectedGuide.safetyTips.map((tip) => (
                <li
                  key={tip}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-brand-900/90 sm:text-sm"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Step-by-step instructions */}
          <div className="mt-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold tracking-tight text-gray-900">
                Step-by-step instructions
              </h2>
              <span className="text-xs font-semibold text-brand-700">
                {doneIndices.length} of {totalSteps} completed
              </span>
            </div>

            <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-gray-200">
              <div
                className="h-full rounded-full bg-brand-600 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <ol className="mt-5 space-y-3">
              {selectedGuide.steps.map((step, index) => {
                const isDone = doneIndices.includes(index);
                return (
                  <li key={step.title}>
                    <button
                      type="button"
                      onClick={() => toggleStep(selectedGuide.id, index)}
                      aria-pressed={isDone}
                      className={`flex w-full items-start gap-3.5 rounded-2xl border p-4 text-left transition ${
                        isDone
                          ? 'border-brand-200 bg-brand-50/40'
                          : 'border-gray-200 bg-white hover:border-brand-200 hover:bg-gray-50/60'
                      }`}
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-xl text-xs font-bold transition ${
                          isDone
                            ? 'bg-brand-600 text-white'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {isDone ? <CheckIcon /> : index + 1}
                      </span>
                      <div className="min-w-0">
                        <h3
                          className={`text-sm font-semibold ${
                            isDone
                              ? 'text-brand-800 line-through decoration-brand-400'
                              : 'text-gray-900'
                          }`}
                        >
                          {step.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-gray-600 sm:text-sm">
                          {step.detail}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* When to call a pro */}
          <div className="mt-7 flex flex-col gap-3 rounded-2xl border border-gray-200 bg-gray-50 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div className="max-w-xl">
              <h2 className="text-xs font-bold uppercase tracking-wider text-gray-500">
                When to call a local pro
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-gray-700 sm:text-sm">
                {selectedGuide.whenToCallPro}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onFindShops(selectedGuide.category)}
              className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-brand-600 px-4 text-xs font-semibold text-white shadow-xs transition hover:bg-brand-700"
            >
              <span>Find {selectedGuide.category} shops</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </button>
          </div>
        </article>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      <div className="rounded-3xl border border-gray-200 bg-white p-5 shadow-xs sm:p-7">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
            <BookOpenIcon className="h-5 w-5" />
          </span>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">
              Repair guides
            </h1>
            <p className="text-xs text-gray-600 sm:text-sm">
              Topic-specific tutorials with safety tips and step-by-step instructions.
            </p>
          </div>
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

            return (
              <button
                key={guide.id}
                type="button"
                onClick={() => {
                  setSelectedGuideId(guide.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-5 text-left shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md focus:outline-none focus:ring-4 focus:ring-brand-50"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700 ring-1 ring-inset ring-brand-100">
                    {CATEGORY_ICONS[guide.category]}
                    <span>{guide.category}</span>
                  </span>
                  <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-[11px] font-medium text-gray-600">
                    {guide.difficulty}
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
                    {guide.safetyTips.length} safety tips
                  </span>
                  <span>{guide.steps.length} steps</span>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3.5 text-xs font-semibold text-brand-700">
                  <span>
                    {doneCount > 0
                      ? `Continue (${doneCount}/${guide.steps.length} steps)`
                      : 'Open tutorial'}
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
