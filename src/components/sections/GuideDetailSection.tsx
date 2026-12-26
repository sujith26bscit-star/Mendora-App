import type {
  GuideStatus,
  RepairCategory,
  RepairGuide,
} from '../../types/repair';
import { getGuideStatusLabel } from '../../utils/guideProgress';
import { CATEGORY_ICONS } from '../categoryIcons';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckBadgeIcon,
  CheckIcon,
  ClockIcon,
  ShieldIcon,
} from '../Icons';

const STATUS_OPTIONS: GuideStatus[] = [
  'not_started',
  'in_progress',
  'completed',
];

interface GuideDetailSectionProps {
  guide: RepairGuide;
  status: GuideStatus;
  doneStepIndices: number[];
  checkedToolIndices: number[];
  previousGuide: RepairGuide | null;
  nextGuide: RepairGuide | null;
  onBack: () => void;
  onToggleStep: (guideId: string, stepIndex: number) => void;
  onToggleTool: (guideId: string, toolIndex: number) => void;
  onStatusChange: (guideId: string, status: GuideStatus) => void;
  onSelectGuide: (guideId: string) => void;
  onFindShops: (category: RepairCategory) => void;
}

export function GuideDetailSection({
  guide,
  status,
  doneStepIndices,
  checkedToolIndices,
  previousGuide,
  nextGuide,
  onBack,
  onToggleStep,
  onToggleTool,
  onStatusChange,
  onSelectGuide,
  onFindShops,
}: GuideDetailSectionProps) {
  const isCompleted = status === 'completed';
  const totalSteps = guide.steps.length;
  const completedStepCount = doneStepIndices.length;
  const progressPercent = isCompleted
    ? 100
    : totalSteps > 0
      ? Math.round((completedStepCount / totalSteps) * 100)
      : 0;

  const statusStyle = isCompleted
    ? 'bg-brand-600 text-white'
    : status === 'in_progress'
      ? 'bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-200'
      : 'bg-gray-100 text-gray-600';

  return (
    <section className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-10">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex h-10 items-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 text-xs font-semibold text-gray-700 shadow-xs transition hover:border-brand-200 hover:bg-brand-50/50 hover:text-brand-700"
        >
          <ArrowLeftIcon className="h-4 w-4" />
          <span>Back to repair guides</span>
        </button>

        <span
          role="status"
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${statusStyle}`}
        >
          {isCompleted && <CheckBadgeIcon className="h-3.5 w-3.5" />}
          <span>{getGuideStatusLabel(status)}</span>
        </span>
      </div>

      <article className="rounded-3xl border border-gray-200 bg-white p-5 shadow-xs sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700 ring-1 ring-inset ring-brand-100">
            {CATEGORY_ICONS[guide.category]}
            <span>{guide.category}</span>
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-gray-500">
            <ClockIcon className="h-3.5 w-3.5 text-gray-400" />
            {guide.readTime}
          </span>
          <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600">
            {guide.difficulty}
          </span>
        </div>

        <h1 className="mt-4 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
          {guide.title}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-gray-600 sm:text-base">
          {guide.summary}
        </p>

        {/* Required tools checklist */}
        <div className="mt-6 rounded-2xl border border-gray-200 bg-gray-50/70 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-gray-900">Required tools</h2>
            <span className="text-xs font-medium text-gray-500">
              {checkedToolIndices.length} of {guide.toolsNeeded.length} ready
            </span>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {guide.toolsNeeded.map((tool, index) => {
              const isChecked = checkedToolIndices.includes(index);
              return (
                <button
                  key={tool}
                  type="button"
                  onClick={() => onToggleTool(guide.id, index)}
                  aria-pressed={isChecked}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-xl px-3 text-xs font-medium transition ${
                    isChecked
                      ? 'bg-brand-600 text-white shadow-xs'
                      : 'border border-gray-200 bg-white text-gray-700 hover:border-brand-200 hover:bg-brand-50/60 hover:text-brand-700'
                  }`}
                >
                  <span
                    className={`flex h-4 w-4 items-center justify-center rounded-md ${
                      isChecked
                        ? 'bg-white/20 text-white'
                        : 'border border-gray-300 bg-gray-50'
                    }`}
                  >
                    {isChecked && <CheckIcon className="h-3 w-3" />}
                  </span>
                  <span>{tool}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Safety precautions */}
        <div className="mt-6 rounded-2xl border border-brand-200 bg-brand-50/70 p-4 sm:p-5">
          <div className="flex items-center gap-2 text-brand-800">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white">
              <ShieldIcon className="h-4 w-4" />
            </span>
            <h2 className="text-sm font-bold">Safety precautions</h2>
          </div>
          <ul className="mt-3 space-y-2">
            {guide.safetyTips.map((tip) => (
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
              Instructions
            </h2>
            <span className="text-xs font-semibold text-brand-700">
              {completedStepCount} of {totalSteps} steps done ({progressPercent}%)
            </span>
          </div>

          <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-gray-200">
            <div
              className="h-full rounded-full bg-brand-600 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <ol className="mt-5 space-y-3">
            {guide.steps.map((step, index) => {
              const isDone = doneStepIndices.includes(index);
              return (
                <li key={step.title}>
                  <button
                    type="button"
                    onClick={() => onToggleStep(guide.id, index)}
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

        {/* 3-state learning progress selector */}
        <div className="mt-7 rounded-2xl border border-gray-200 bg-gray-50 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                Learning progress
              </p>
              <p className="mt-0.5 text-xs text-gray-500">
                Saved automatically on this device.
              </p>
            </div>
            <span className="text-xs font-semibold text-brand-700">
              {getGuideStatusLabel(status)}
            </span>
          </div>

          <div
            role="radiogroup"
            aria-label="Guide learning status"
            className="mt-3.5 grid grid-cols-1 gap-1.5 rounded-2xl bg-gray-200/70 p-1 sm:grid-cols-3"
          >
            {STATUS_OPTIONS.map((option) => {
              const isSelected = status === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onStatusChange(guide.id, option)}
                  className={`inline-flex h-10 items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-semibold transition ${
                    isSelected
                      ? option === 'completed'
                        ? 'bg-brand-600 text-white shadow-xs'
                        : 'bg-white text-brand-700 shadow-xs'
                      : 'text-gray-600 hover:bg-white/60 hover:text-gray-900'
                  }`}
                >
                  {option === 'completed' && isSelected && (
                    <CheckBadgeIcon className="h-4 w-4" />
                  )}
                  <span>{getGuideStatusLabel(option)}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* When to call a pro */}
        <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-dashed border-gray-300 bg-white p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div className="max-w-xl">
            <h2 className="text-xs font-bold uppercase tracking-wider text-gray-500">
              When to call a local pro
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-gray-700 sm:text-sm">
              {guide.whenToCallPro}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onFindShops(guide.category)}
            className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl border border-brand-200 bg-brand-50 px-4 text-xs font-semibold text-brand-700 transition hover:bg-brand-100"
          >
            <span>Find {guide.category} shops</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </button>
        </div>
      </article>

      {/* Previous / Next guide navigation */}
      {(previousGuide || nextGuide) && (
        <nav
          aria-label="Guide pagination"
          className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2"
        >
          {previousGuide ? (
            <button
              type="button"
              onClick={() => onSelectGuide(previousGuide.id)}
              className="flex flex-col items-start rounded-2xl border border-gray-200 bg-white p-4 text-left shadow-xs transition hover:border-brand-200 hover:bg-brand-50/40"
            >
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-gray-400">
                <ArrowLeftIcon className="h-3 w-3" />
                Previous guide
              </span>
              <span className="mt-1 text-sm font-semibold text-gray-900">
                {previousGuide.title}
              </span>
            </button>
          ) : (
            <div className="hidden sm:block" />
          )}

          {nextGuide && (
            <button
              type="button"
              onClick={() => onSelectGuide(nextGuide.id)}
              className="flex flex-col items-end rounded-2xl border border-gray-200 bg-white p-4 text-right shadow-xs transition hover:border-brand-200 hover:bg-brand-50/40"
            >
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-gray-400">
                Next guide
                <ArrowRightIcon className="h-3 w-3" />
              </span>
              <span className="mt-1 text-sm font-semibold text-gray-900">
                {nextGuide.title}
              </span>
            </button>
          )}
        </nav>
      )}
    </section>
  );
}
