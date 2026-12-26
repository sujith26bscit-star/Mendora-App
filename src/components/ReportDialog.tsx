import { useEffect, useState, type FormEvent } from 'react';
import type { ReportReason } from '../types/repair';
import { AlertCircleIcon, CloseIcon, FlagIcon } from './Icons';

const REASON_OPTIONS: Array<{
  value: ReportReason;
  label: string;
  description: string;
}> = [
  {
    value: 'incorrect',
    label: 'Incorrect information',
    description: 'Wrong location, contact details, pricing, or repair info.',
  },
  {
    value: 'duplicate',
    label: 'Duplicate listing',
    description: 'This recommendation already exists on Mendora.',
  },
  {
    value: 'inappropriate',
    label: 'Inappropriate content',
    description: 'Spam, misleading promotion, or abusive language.',
  },
];

const MAX_DETAILS_LENGTH = 240;

interface ReportDialogProps {
  recommendationTitle: string;
  onSubmit: (reason: ReportReason, details: string) => void;
  onCancel: () => void;
}

export function ReportDialog({
  recommendationTitle,
  onSubmit,
  onCancel,
}: ReportDialogProps) {
  const [reason, setReason] = useState<ReportReason | ''>('');
  const [details, setDetails] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onCancel]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!reason) {
      setError('Please select a report reason.');
      return;
    }
    onSubmit(reason, details.trim());
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 p-4 backdrop-blur-[2px]"
      onClick={onCancel}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="report-dialog-title"
        onClick={(event) => event.stopPropagation()}
        className="max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-3xl border border-gray-200 bg-white p-6 shadow-xl"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-100">
              <FlagIcon className="h-5 w-5" />
            </span>
            <div>
              <h2
                id="report-dialog-title"
                className="text-base font-bold tracking-tight text-gray-900 sm:text-lg"
              >
                Report recommendation
              </h2>
              <p className="line-clamp-1 text-xs text-gray-500">
                {recommendationTitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCancel}
            aria-label="Close report dialog"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          <fieldset>
            <legend className="mb-2 text-xs font-semibold text-gray-700">
              Report reason *
            </legend>
            <div className="space-y-2">
              {REASON_OPTIONS.map((option) => {
                const isSelected = reason === option.value;
                return (
                  <label
                    key={option.value}
                    className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-3 transition ${
                      isSelected
                        ? 'border-brand-500 bg-brand-50/70 ring-2 ring-brand-100'
                        : 'border-gray-200 bg-gray-50 hover:border-brand-200 hover:bg-white'
                    }`}
                  >
                    <input
                      type="radio"
                      name="report-reason"
                      value={option.value}
                      checked={isSelected}
                      onChange={() => {
                        setReason(option.value);
                        setError('');
                      }}
                      className="mt-0.5 h-4 w-4 accent-teal-600"
                    />
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold text-gray-900 sm:text-sm">
                        {option.label}
                      </span>
                      <span className="block text-[11px] leading-relaxed text-gray-500">
                        {option.description}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
            {error && (
              <p
                role="alert"
                className="mt-2 flex items-center gap-1 text-xs text-red-600"
              >
                <AlertCircleIcon className="h-3.5 w-3.5 shrink-0" />
                <span>{error}</span>
              </p>
            )}
          </fieldset>

          <div>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <label
                htmlFor="report-details"
                className="text-xs font-semibold text-gray-700"
              >
                Additional notes{' '}
                <span className="font-normal text-gray-400">(optional)</span>
              </label>
              <span className="text-[11px] text-gray-400">
                {details.length} / {MAX_DETAILS_LENGTH}
              </span>
            </div>
            <textarea
              id="report-details"
              rows={2}
              maxLength={MAX_DETAILS_LENGTH}
              value={details}
              onChange={(event) => setDetails(event.target.value)}
              placeholder="Share a quick detail to help keep Mendora accurate..."
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 transition focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-50"
            />
          </div>

          <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onCancel}
              className="inline-flex h-10 items-center justify-center rounded-xl border border-gray-200 bg-white px-4 text-xs font-semibold text-gray-700 transition hover:bg-gray-50 sm:text-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-brand-600 px-5 text-xs font-semibold text-white shadow-xs transition hover:bg-brand-700 sm:text-sm"
            >
              <FlagIcon className="h-4 w-4" />
              <span>Submit report</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
