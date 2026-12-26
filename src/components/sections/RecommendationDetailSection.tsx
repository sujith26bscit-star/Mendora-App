import { useState, type FormEvent } from 'react';
import type { AuthUser } from '../../types/auth';
import type {
  RepairRecommendation,
  RepairReview,
  VoteChoice,
} from '../../types/repair';
import { CATEGORY_ICONS } from '../categoryIcons';
import {
  AlertCircleIcon,
  ArrowLeftIcon,
  BookmarkIcon,
  CheckBadgeIcon,
  ClockIcon,
  CopyIcon,
  FlagIcon,
  MailIcon,
  MapPinIcon,
  MessageIcon,
  PencilIcon,
  PhoneIcon,
  ShareIcon,
  StarIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
  TrashIcon,
} from '../Icons';
import { StarRatingInput } from '../StarRatingInput';

const MAX_REVIEW_LENGTH = 240;

interface RecommendationDetailSectionProps {
  recommendation: RepairRecommendation;
  user: AuthUser | null;
  backLabel: string;
  userVote?: VoteChoice;
  isSaved: boolean;
  isOwner: boolean;
  isReported: boolean;
  onBack: () => void;
  onVote: (id: string, vote: VoteChoice) => void;
  onToggleSave: (id: string) => void;
  onAddReview: (recommendationId: string, review: RepairReview) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onReport: (id: string) => void;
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
  user,
  backLabel,
  userVote,
  isSaved,
  isOwner,
  isReported,
  onBack,
  onVote,
  onToggleSave,
  onAddReview,
  onEdit,
  onDelete,
  onReport,
}: RecommendationDetailSectionProps) {
  const [feedback, setFeedback] = useState<string>('');
  const [reviewRating, setReviewRating] = useState<number>(0);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewAuthor, setReviewAuthor] = useState(user?.name ?? '');
  const [reviewError, setReviewError] = useState<{
    rating?: string;
    comment?: string;
  }>({});

  const reviews = recommendation.reviews ?? [];

  const handleReviewSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextError: { rating?: string; comment?: string } = {};

    if (reviewRating < 1 || reviewRating > 5) {
      nextError.rating = 'Please select a star rating from 1 to 5.';
    }
    if (reviewComment.trim().length < 5) {
      nextError.comment = 'Please write a short review (at least 5 characters).';
    }

    if (nextError.rating || nextError.comment) {
      setReviewError(nextError);
      return;
    }

    const newReview: RepairReview = {
      id: `rev-${Date.now()}`,
      author: reviewAuthor.trim() || user?.name || 'Neighbor',
      rating: reviewRating,
      comment: reviewComment.trim(),
      createdAt: 'Just now',
    };

    onAddReview(recommendation.id, newReview);
    setReviewRating(0);
    setReviewComment('');
    setReviewError({});
    showTempFeedback('Review posted');
  };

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

            {isOwner ? (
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
            ) : (
              <button
                type="button"
                disabled={isReported}
                onClick={() => onReport(recommendation.id)}
                className={`inline-flex h-10 items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold transition sm:ml-auto sm:text-sm ${
                  isReported
                    ? 'cursor-default bg-gray-100 text-gray-500'
                    : 'border border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <FlagIcon className="h-4 w-4" />
                <span>{isReported ? 'Reported' : 'Report'}</span>
              </button>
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

      {/* Ratings & short reviews */}
      <div className="mt-6 rounded-3xl border border-gray-200 bg-white p-5 shadow-xs sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
              <MessageIcon className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-bold tracking-tight text-gray-900">
                Ratings & reviews
              </h2>
              <p className="text-xs text-gray-500">
                Share a quick rating based on your experience.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-2xl bg-gray-50 px-3.5 py-2 ring-1 ring-inset ring-gray-200">
            <StarIcon className="h-4 w-4 text-brand-600" />
            <span className="text-base font-bold text-gray-900">
              {recommendation.rating.toFixed(1)}
            </span>
            <span className="text-xs text-gray-500">
              ({recommendation.reviewCount}{' '}
              {recommendation.reviewCount === 1 ? 'review' : 'reviews'})
            </span>
          </div>
        </div>

        <form
          onSubmit={handleReviewSubmit}
          noValidate
          className="mt-5 rounded-2xl border border-gray-200 bg-gray-50/70 p-4 space-y-4 sm:p-5"
        >
          <div>
            <span className="mb-1.5 block text-xs font-semibold text-gray-700">
              Your rating *
            </span>
            <StarRatingInput
              value={reviewRating}
              hasError={Boolean(reviewError.rating)}
              onChange={(nextValue) => {
                setReviewRating(nextValue);
                setReviewError((prev) =>
                  prev.rating ? { ...prev, rating: undefined } : prev
                );
              }}
            />
            {reviewError.rating && (
              <p
                role="alert"
                className="mt-1.5 flex items-center gap-1 text-xs text-red-600"
              >
                <AlertCircleIcon className="h-3.5 w-3.5 shrink-0" />
                <span>{reviewError.rating}</span>
              </p>
            )}
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <label
                htmlFor="review-comment"
                className="text-xs font-semibold text-gray-700"
              >
                Short review *
              </label>
              <span className="text-[11px] text-gray-400">
                {reviewComment.length} / {MAX_REVIEW_LENGTH}
              </span>
            </div>
            <textarea
              id="review-comment"
              rows={2}
              maxLength={MAX_REVIEW_LENGTH}
              value={reviewComment}
              onChange={(event) => {
                setReviewComment(event.target.value);
                setReviewError((prev) =>
                  prev.comment ? { ...prev, comment: undefined } : prev
                );
              }}
              placeholder="Was the pricing fair and the repair lasting?"
              aria-invalid={Boolean(reviewError.comment)}
              className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 transition focus:outline-none focus:ring-4 ${
                reviewError.comment
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                  : 'border-gray-200 focus:border-brand-500 focus:ring-brand-50'
              }`}
            />
            {reviewError.comment && (
              <p
                role="alert"
                className="mt-1.5 flex items-center gap-1 text-xs text-red-600"
              >
                <AlertCircleIcon className="h-3.5 w-3.5 shrink-0" />
                <span>{reviewError.comment}</span>
              </p>
            )}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              type="text"
              value={reviewAuthor}
              onChange={(event) => setReviewAuthor(event.target.value)}
              placeholder="Your name (optional)"
              aria-label="Your name"
              className="h-10 flex-1 rounded-xl border border-gray-200 bg-white px-3.5 text-xs text-gray-900 placeholder:text-gray-400 focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-50"
            />
            <button
              type="submit"
              className="inline-flex h-10 shrink-0 items-center justify-center rounded-xl bg-brand-600 px-5 text-xs font-semibold text-white shadow-xs transition hover:bg-brand-700"
            >
              Post review
            </button>
          </div>
        </form>

        <div className="mt-6 space-y-3">
          {reviews.length > 0 ? (
            reviews.map((review) => (
              <div
                key={review.id}
                className="rounded-2xl border border-gray-100 bg-gray-50/50 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-semibold text-brand-700 ring-1 ring-inset ring-brand-100"
                      aria-hidden="true"
                    >
                      {review.author.trim().charAt(0).toUpperCase() || 'N'}
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-gray-900">
                        {review.author}
                      </p>
                      <p className="text-[11px] text-gray-400">
                        {review.createdAt}
                      </p>
                    </div>
                  </div>

                  <div
                    className="inline-flex items-center gap-0.5"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {[1, 2, 3, 4, 5].map((star) => (
                      <StarIcon
                        key={star}
                        className={`h-3.5 w-3.5 ${
                          star <= review.rating
                            ? 'text-brand-600'
                            : 'text-gray-200'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-gray-700">
                  {review.comment}
                </p>
              </div>
            ))
          ) : (
            <p className="rounded-2xl border border-dashed border-gray-200 px-4 py-6 text-center text-xs text-gray-500">
              No written reviews yet. Be the first to rate and share a short review.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
