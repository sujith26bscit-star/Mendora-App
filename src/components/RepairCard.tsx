import type { RepairRecommendation } from '../types/repair';
import { CheckBadgeIcon, ClockIcon, MapPinIcon, StarIcon } from './Icons';

interface RepairCardProps {
  recommendation: RepairRecommendation;
}

export function RepairCard({ recommendation }: RepairCardProps) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition hover:border-brand-600/40 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex items-center rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-800">
          {recommendation.category}
        </span>

        <div className="flex items-center gap-1 text-sm font-semibold text-stone-800">
          <StarIcon className="h-4 w-4 text-amber-500" />
          <span>{recommendation.rating.toFixed(1)}</span>
          <span className="text-xs font-normal text-stone-400">
            ({recommendation.reviewCount})
          </span>
        </div>
      </div>

      <h3 className="mt-3 flex items-center gap-1.5 text-lg font-semibold text-stone-900">
        {recommendation.name}
        {recommendation.verified && (
          <span title="Community verified" className="text-brand-700">
            <CheckBadgeIcon className="h-4 w-4" />
          </span>
        )}
      </h3>

      <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-stone-500">
        <span className="inline-flex items-center gap-1">
          <MapPinIcon className="h-3.5 w-3.5" />
          {recommendation.neighborhood}
        </span>
        <span className="inline-flex items-center gap-1">
          <ClockIcon className="h-3.5 w-3.5" />
          {recommendation.turnaround}
        </span>
      </div>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-stone-600">
        {recommendation.summary}
      </p>

      <div className="mt-4 border-t border-stone-100 pt-3 text-xs text-stone-500">
        Recommended by{' '}
        <span className="font-medium text-stone-700">
          {recommendation.recommendedBy}
        </span>
      </div>
    </article>
  );
}
