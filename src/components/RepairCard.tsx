import type { RepairRecommendation, VoteChoice } from '../types/repair';
import type { MatchedField } from '../utils/searchRepairs';
import { CATEGORY_ICONS } from './categoryIcons';
import {
  BookmarkIcon,
  CheckBadgeIcon,
  ClockIcon,
  MapPinIcon,
  PencilIcon,
  PhoneIcon,
  StarIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
  TrashIcon,
} from './Icons';

interface RepairCardProps {
  recommendation: RepairRecommendation;
  matchedFields?: MatchedField[];
  userVote?: VoteChoice;
  isSaved?: boolean;
  onVote?: (id: string, vote: VoteChoice) => void;
  onToggleSave?: (id: string) => void;
  onSelect?: (id: string) => void;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export function RepairCard({
  recommendation,
  matchedFields = [],
  userVote,
  isSaved = false,
  onVote,
  onToggleSave,
  onSelect,
  onEdit,
  onDelete,
}: RepairCardProps) {
  const initial = recommendation.recommendedBy.trim().charAt(0).toUpperCase();

  return (
    <article
      onClick={onSelect ? () => onSelect(recommendation.id) : undefined}
      onKeyDown={
        onSelect
          ? (event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                onSelect(recommendation.id);
              }
            }
          : undefined
      }
      role={onSelect ? 'button' : undefined}
      tabIndex={onSelect ? 0 : undefined}
      className={`flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md ${
        onSelect
          ? 'cursor-pointer focus:outline-none focus:ring-4 focus:ring-brand-50'
          : ''
      }`}
    >
      {recommendation.imageUrl && (
        <img
          src={recommendation.imageUrl}
          alt={recommendation.title}
          className="h-40 w-full border-b border-gray-100 object-cover"
        />
      )}

      <div className="flex flex-1 flex-col p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700 ring-1 ring-inset ring-brand-100">
          {CATEGORY_ICONS[recommendation.category]}
          <span>{recommendation.category}</span>
        </span>

        <div className="flex shrink-0 items-center gap-1.5">
          <div className="inline-flex items-center gap-1 rounded-full bg-gray-50 px-2.5 py-1 text-xs font-semibold text-gray-800 ring-1 ring-inset ring-gray-200">
            <StarIcon className="h-3.5 w-3.5 text-brand-600" />
            <span>{recommendation.rating.toFixed(1)}</span>
            <span className="font-normal text-gray-400">
              ({recommendation.reviewCount})
            </span>
          </div>

          {onToggleSave && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onToggleSave(recommendation.id);
              }}
              aria-pressed={isSaved}
              aria-label={isSaved ? 'Remove bookmark' : 'Save bookmark'}
              title={isSaved ? 'Saved — click to remove' : 'Save recommendation'}
              className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition ${
                isSaved
                  ? 'bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-200'
                  : 'bg-gray-50 text-gray-400 ring-1 ring-inset ring-gray-200 hover:bg-brand-50 hover:text-brand-600'
              }`}
            >
              <BookmarkIcon className="h-3.5 w-3.5" filled={isSaved} />
            </button>
          )}
        </div>
      </div>

      <h3 className="mt-4 flex items-start gap-1.5 text-base font-semibold leading-snug tracking-tight text-gray-900">
        <span>{recommendation.title}</span>
        {recommendation.verified && (
          <span
            title="Verified recommendation"
            className="mt-0.5 shrink-0 text-brand-600"
          >
            <CheckBadgeIcon className="h-4 w-4" />
          </span>
        )}
      </h3>

      <div className="mt-1.5 flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-brand-700">
          {recommendation.name}
        </span>
        <span className="rounded-md bg-gray-100 px-2 py-0.5 text-[11px] font-medium text-gray-600">
          {recommendation.repairType}
        </span>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-gray-500">
        <span className="inline-flex items-center gap-1">
          <MapPinIcon className="h-3.5 w-3.5 text-gray-400" />
          {recommendation.neighborhood}
        </span>
        <span className="inline-flex items-center gap-1">
          <ClockIcon className="h-3.5 w-3.5 text-gray-400" />
          {recommendation.turnaround}
        </span>
        {recommendation.contact && (
          <span className="inline-flex items-center gap-1 text-gray-600">
            <PhoneIcon className="h-3.5 w-3.5 text-brand-600" />
            <span className="max-w-[160px] truncate">{recommendation.contact}</span>
          </span>
        )}
      </div>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600">
        {recommendation.summary}
      </p>

      {matchedFields.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] text-gray-400">Matched:</span>
          {matchedFields.map((field) => (
            <span
              key={field}
              className="rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-semibold text-brand-700"
            >
              {field}
            </span>
          ))}
        </div>
      )}

      <div className="mt-5 flex items-center justify-between gap-2 border-t border-gray-100 pt-3.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-semibold text-brand-700 ring-1 ring-inset ring-brand-100"
            aria-hidden="true"
          >
            {initial}
          </span>
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-gray-900">
              {recommendation.recommendedBy}
            </p>
            <p className="truncate text-[11px] text-gray-500">
              {recommendation.contributorRole} · {recommendation.postedAt}
            </p>
          </div>
        </div>

        {onVote ? (
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              disabled={userVote === 'helpful'}
              onClick={(event) => {
                event.stopPropagation();
                onVote(recommendation.id, 'helpful');
              }}
              aria-pressed={userVote === 'helpful'}
              aria-label={`Mark helpful (${recommendation.helpfulCount} helpful votes)`}
              title={
                userVote === 'helpful'
                  ? 'You voted Helpful'
                  : 'Mark as helpful'
              }
              className={`inline-flex h-8 items-center gap-1 rounded-full px-2.5 text-[11px] font-semibold transition ${
                userVote === 'helpful'
                  ? 'cursor-default bg-brand-600 text-white shadow-xs'
                  : 'bg-gray-100 text-gray-600 hover:bg-brand-50 hover:text-brand-700'
              }`}
            >
              <ThumbsUpIcon className="h-3.5 w-3.5" />
              <span>{recommendation.helpfulCount}</span>
            </button>

            <button
              type="button"
              disabled={userVote === 'not_helpful'}
              onClick={(event) => {
                event.stopPropagation();
                onVote(recommendation.id, 'not_helpful');
              }}
              aria-pressed={userVote === 'not_helpful'}
              aria-label={`Mark not helpful (${recommendation.notHelpfulCount} not helpful votes)`}
              title={
                userVote === 'not_helpful'
                  ? 'You voted Not Helpful'
                  : 'Mark as not helpful'
              }
              className={`inline-flex h-8 w-8 items-center justify-center rounded-full transition ${
                userVote === 'not_helpful'
                  ? 'cursor-default bg-gray-700 text-white shadow-xs'
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-gray-800'
              }`}
            >
              <ThumbsDownIcon className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium text-gray-500">
            <ThumbsUpIcon className="h-3.5 w-3.5 text-gray-400" />
            {recommendation.helpfulCount} helpful
          </span>
        )}
      </div>

      {(onEdit || onDelete) && (
        <div className="mt-3 flex items-center gap-2 border-t border-gray-100 pt-3">
          {onEdit && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onEdit(recommendation.id);
              }}
              className="inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-xl border border-gray-200 bg-white px-3 text-xs font-semibold text-gray-700 transition hover:border-brand-200 hover:bg-brand-50/60 hover:text-brand-700"
            >
              <PencilIcon className="h-3.5 w-3.5" />
              <span>Edit</span>
            </button>
          )}
          {onDelete && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onDelete(recommendation.id);
              }}
              className="inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-xl border border-gray-200 bg-white px-3 text-xs font-semibold text-red-600 transition hover:border-red-200 hover:bg-red-50"
            >
              <TrashIcon className="h-3.5 w-3.5" />
              <span>Delete</span>
            </button>
          )}
        </div>
      )}
      </div>
    </article>
  );
}
