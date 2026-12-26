import { useState } from 'react';
import type { RepairRecommendation, VoteChoice } from '../../types/repair';
import { CATEGORY_ICONS } from '../categoryIcons';
import {
  ArrowLeftIcon,
  BookmarkIcon,
  CheckBadgeIcon,
  ClockIcon,
  CopyIcon,
  MailIcon,
  MapPinIcon,
  PencilIcon,
  PhoneIcon,
  ShareIcon,
  StarIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
  TrashIcon,
} from '../Icons';

interface RecommendationDetailSectionProps {
  recommendation: RepairRecommendation;
  backLabel: string;
  userVote?: VoteChoice;
  isSaved: boolean;
  isOwner: boolean;
  onBack: () => void;
  onVote: (id: string, vote: VoteChoice) => void;
  onToggleSave: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

function getContactHref(contact: string): string | null {
  const trimmed = contact.trim();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return `mailto:${trimmed}`;
  }
  const digits = trimmed.replace(/[^\d+]/g, '');
  if (digits.length >= 7) {
    return `tel:${digits}`;
  }
  return null;
}

export function RecommendationDetailSection({
  recommendation,
  backLabel,
  userVote,
  isSaved,
  isOwner,
  onBack,
  onVote,
  onToggleSave,
  onEdit,
  onDelete,
}: RecommendationDetailSectionProps) {
  const [feedback, setFeedback] = useState<string>('');

  const initial = recommendation.recommendedBy.trim().charAt(0).toUpperCase();
  const contactHref = recommendation.contact
    ? getContactHref(recommendation.contact)
    : null;
  const isEmailContact = Boolean(contactHref?.startsWith('mailto:'));

  const showTempFeedback = (message: string) => {
    setFeedback(message);
    window.setTimeout(() => {
      setFeedback((prev) => (prev === message ? '' : prev));
    }, 2200);
  };

  const handleCopy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showTempFeedback(`${label} copied`);
    } catch {
      showTempFeedback(`Ready to copy: ${label}`);
    }
  };

  const handleShare = async () => {
    const shareText = `${recommendation.title} — ${recommendation.name} (${recommendation.neighborhood})`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: recommendation.title,
          text: shareText,
        });
        return;
      } catch {
        // User canceled or share unavailable; fall back to copy
      }
    }
    await handleCopy(shareText, 'Recommendation details');
  };

  return (
    <section className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-10">
      <div className="mb-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex h-10 items-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 text-xs font-semibold text-gray-700 shadow-xs transition hover:border-brand-200 hover:bg-brand-50/50 hover:text-brand-700"
        >
          <ArrowLeftIcon className="h-4 w-4" />
          <span>{backLabel}</span>
        </button>

        {feedback && (
          <span
            role="status"
            className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 ring-1 ring-inset ring-brand-100"
          >
            {feedback}
          </span>
        )}
      </div>

      <article className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xs">
        {recommendation.imageUrl && (
          <img
            src={recommendation.imageUrl}
            alt={recommendation.title}
            className="h-56 w-full border-b border-gray-100 object-cover sm:h-72"
          />
        )}

        <div className="p-5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700 ring-1 ring-inset ring-brand-100">
                {CATEGORY_ICONS[recommendation.category]}
                <span>{recommendation.category}</span>
              </span>
              <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                {recommendation.repairType}
              </span>
            </div>

            <div className="inline-flex items-center gap-1 rounded-full bg-gray-50 px-3 py-1 text-xs font-semibold text-gray-900 ring-1 ring-inset ring-gray-200">
              <StarIcon className="h-3.5 w-3.5 text-brand-600" />
              <span>{recommendation.rating.toFixed(1)}</span>
              <span className="font-normal text-gray-500">
                · {recommendation.reviewCount} reviews
              </span>
            </div>
          </div>

          <h1 className="mt-4 flex items-start gap-2 text-2xl font-bold leading-snug tracking-tight text-gray-900 sm:text-3xl">
            <span>{recommendation.title}</span>
            {recommendation.verified && (
              <span
                title="Verified recommendation"
                className="mt-1 shrink-0 text-brand-600"
              >
                <CheckBadgeIcon className="h-5 w-5" />
              </span>
            )}
          </h1>

          <p className="mt-1.5 text-sm font-semibold text-brand-700">
            {recommendation.name}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-gray-700 sm:text-base">
            {recommendation.summary}
          </p>

          {/* Helpful actions bar */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5 border-y border-gray-100 py-4">
            <button
              type="button"
              disabled={userVote === 'helpful'}
              onClick={() => {
                onVote(recommendation.id, 'helpful');
                showTempFeedback(
                  userVote === 'not_helpful'
                    ? 'Vote switched to Helpful'
                    : 'Marked as Helpful'
                );
              }}
              aria-pressed={userVote === 'helpful'}
              className={`inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs font-semibold transition sm:text-sm ${
                userVote === 'helpful'
                  ? 'cursor-default bg-brand-600 text-white shadow-xs'
                  : 'border border-gray-200 bg-white text-gray-700 hover:border-brand-200 hover:bg-brand-50/60 hover:text-brand-700'
              }`}
            >
              <ThumbsUpIcon className="h-4 w-4" />
              <span>Helpful ({recommendation.helpfulCount})</span>
            </button>

            <button
              type="button"
              disabled={userVote === 'not_helpful'}
              onClick={() => {
                onVote(recommendation.id, 'not_helpful');
                showTempFeedback(
                  userVote === 'helpful'
                    ? 'Vote switched to Not Helpful'
                    : 'Marked as Not Helpful'
                );
              }}
              aria-pressed={userVote === 'not_helpful'}
              className={`inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs font-semibold transition sm:text-sm ${
                userVote === 'not_helpful'
                  ? 'cursor-default bg-gray-700 text-white shadow-xs'
                  : 'border border-gray-200 bg-white text-gray-700 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              <ThumbsDownIcon className="h-4 w-4" />
              <span>Not Helpful ({recommendation.notHelpfulCount})</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleSave(recommendation.id)}
              aria-pressed={isSaved}
              className={`inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs font-semibold transition sm:text-sm ${
                isSaved
                  ? 'bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-200'
                  : 'border border-gray-200 bg-white text-gray-700 hover:border-brand-200 hover:bg-brand-50/60 hover:text-brand-700'
              }`}
            >
              <BookmarkIcon className="h-4 w-4" filled={isSaved} />
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 text-xs font-semibold text-gray-700 transition hover:border-brand-200 hover:bg-brand-50/60 hover:text-brand-700 sm:text-sm"
            >
              <ShareIcon className="h-4 w-4" />
              <span>Share</span>
            </button>

            {isOwner && (
              <div className="flex w-full gap-2 pt-2 sm:ml-auto sm:w-auto sm:pt-0">
                <button
                  type="button"
                  onClick={() => onEdit(recommendation.id)}
                  className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl border border-gray-200 bg-white px-4 text-xs font-semibold text-gray-700 transition hover:border-brand-200 hover:bg-brand-50/60 hover:text-brand-700 sm:flex-initial sm:text-sm"
                >
                  <PencilIcon className="h-4 w-4" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(recommendation.id)}
                  className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl border border-red-200 bg-red-50/70 px-4 text-xs font-semibold text-red-700 transition hover:bg-red-100 sm:flex-initial sm:text-sm"
                >
                  <TrashIcon className="h-4 w-4" />
                  <span>Delete</span>
                </button>
              </div>
            )}
          </div>

          {/* Repair info grid */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl bg-gray-50 p-3.5 ring-1 ring-inset ring-gray-200">
              <p className="text-[11px] font-medium text-gray-500">Category</p>
              <p className="mt-1 text-xs font-semibold text-gray-900 sm:text-sm">
                {recommendation.category}
              </p>
            </div>
            <div className="rounded-2xl bg-gray-50 p-3.5 ring-1 ring-inset ring-gray-200">
              <p className="text-[11px] font-medium text-gray-500">
                Repair type
              </p>
              <p className="mt-1 text-xs font-semibold text-gray-900 sm:text-sm">
                {recommendation.repairType}
              </p>
            </div>
            <div className="rounded-2xl bg-gray-50 p-3.5 ring-1 ring-inset ring-gray-200">
              <p className="text-[11px] font-medium text-gray-500">Turnaround</p>
              <p className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-gray-900 sm:text-sm">
                <ClockIcon className="h-3.5 w-3.5 text-brand-600" />
                {recommendation.turnaround}
              </p>
            </div>
            <div className="rounded-2xl bg-brand-50 p-3.5 ring-1 ring-inset ring-brand-100">
              <p className="text-[11px] font-medium text-brand-700">Status</p>
              <p className="mt-1 text-xs font-semibold text-brand-800 sm:text-sm">
                {recommendation.verified ? 'Verified pick' : 'Community post'}
              </p>
            </div>
          </div>

          {/* Location & Contact cards */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand-600 ring-1 ring-inset ring-gray-200">
                    <MapPinIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-gray-500">
                      Location
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-gray-900">
                      {recommendation.neighborhood}
                    </p>
                    <p className="mt-0.5 text-xs text-gray-500">
                      Local area recommended by neighbors
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    handleCopy(recommendation.neighborhood, 'Location')
                  }
                  className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg bg-white px-2.5 text-xs font-medium text-gray-600 ring-1 ring-inset ring-gray-200 transition hover:text-brand-700"
                  aria-label="Copy location"
                >
                  <CopyIcon />
                  <span>Copy</span>
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand-600 ring-1 ring-inset ring-gray-200">
                    {isEmailContact ? (
                      <MailIcon className="h-5 w-5" />
                    ) : (
                      <PhoneIcon className="h-5 w-5" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-gray-500">
                      Contact information
                    </p>
                    {recommendation.contact ? (
                      contactHref ? (
                        <a
                          href={contactHref}
                          className="mt-0.5 block truncate text-sm font-semibold text-brand-700 hover:underline"
                        >
                          {recommendation.contact}
                        </a>
                      ) : (
                        <p className="mt-0.5 truncate text-sm font-semibold text-gray-900">
                          {recommendation.contact}
                        </p>
                      )
                    ) : (
                      <p className="mt-0.5 text-xs text-gray-500">
                        Not provided by contributor
                      </p>
                    )}
                    <p className="mt-0.5 text-xs text-gray-500">
                      Confirm timing and quote before visiting
                    </p>
                  </div>
                </div>

                {recommendation.contact && (
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(recommendation.contact!, 'Contact')
                    }
                    className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg bg-white px-2.5 text-xs font-medium text-gray-600 ring-1 ring-inset ring-gray-200 transition hover:text-brand-700"
                    aria-label="Copy contact information"
                  >
                    <CopyIcon />
                    <span>Copy</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Contributor details */}
          <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-4 sm:p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
              Contributor details
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-600 text-sm font-bold text-white"
                  aria-hidden="true"
                >
                  {initial}
                </span>
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    {recommendation.recommendedBy}
                  </p>
                  <p className="text-xs text-gray-500">
                    {recommendation.contributorRole} · Shared{' '}
                    {recommendation.postedAt}
                  </p>
                </div>
              </div>

              <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700 ring-1 ring-inset ring-brand-100">
                {recommendation.helpfulCount}{' '}
                {recommendation.helpfulCount === 1
                  ? 'helpful vote'
                  : 'helpful votes'}
              </span>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
