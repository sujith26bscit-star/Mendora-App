import { useState } from 'react';
import { REPAIR_GUIDES } from '../../data/guides';
import { BookOpenIcon, CheckBadgeIcon, ChevronDownIcon, ClockIcon } from '../Icons';

export function GuidesSection() {
  const [openGuideId, setOpenGuideId] = useState<string>(
    REPAIR_GUIDES[0]?.id ?? ''
  );

  return (
    <section className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-10">
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
          <BookOpenIcon className="h-5 w-5" />
        </span>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">
            Repair guides
          </h1>
          <p className="text-xs text-gray-500 sm:text-sm">
            Quick checklists to help before you visit a local workshop.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {REPAIR_GUIDES.map((guide) => {
          const isOpen = openGuideId === guide.id;

          return (
            <article
              key={guide.id}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xs transition hover:border-brand-200"
            >
              <button
                type="button"
                onClick={() => setOpenGuideId(isOpen ? '' : guide.id)}
                aria-expanded={isOpen}
                className="flex w-full items-start justify-between gap-4 p-5 text-left"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-700 ring-1 ring-inset ring-brand-100">
                      {guide.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-gray-500">
                      <ClockIcon className="h-3.5 w-3.5 text-gray-400" />
                      {guide.readTime}
                    </span>
                    <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600">
                      {guide.difficulty}
                    </span>
                  </div>
                  <h2 className="mt-2.5 text-base font-semibold text-gray-900">
                    {guide.title}
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-gray-600">
                    {guide.summary}
                  </p>
                </div>

                <span
                  className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-500 transition ${
                    isOpen ? 'rotate-180 bg-brand-50 text-brand-600' : ''
                  }`}
                >
                  <ChevronDownIcon />
                </span>
              </button>

              {isOpen && (
                <div className="border-t border-gray-100 bg-gray-50/70 px-5 py-4">
                  <ul className="space-y-2.5">
                    {guide.tips.map((tip) => (
                      <li
                        key={tip}
                        className="flex items-start gap-2.5 text-sm text-gray-700"
                      >
                        <CheckBadgeIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
