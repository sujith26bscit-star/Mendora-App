import { useState } from 'react';
import { StarIcon } from './Icons';

const RATING_LABELS: Record<number, string> = {
  1: 'Poor',
  2: 'Fair',
  3: 'Good',
  4: 'Very good',
  5: 'Excellent',
};

interface StarRatingInputProps {
  value: number;
  onChange: (value: number) => void;
  hasError?: boolean;
}

export function StarRatingInput({
  value,
  onChange,
  hasError = false,
}: StarRatingInputProps) {
  const [hovered, setHovered] = useState(0);
  const displayValue = hovered || value;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div
        role="radiogroup"
        aria-label="Rate from 1 to 5 stars"
        onMouseLeave={() => setHovered(0)}
        className={`inline-flex items-center gap-1 rounded-xl border bg-gray-50 px-2 py-1.5 ${
          hasError ? 'border-red-400' : 'border-gray-200'
        }`}
      >
        {[1, 2, 3, 4, 5].map((star) => {
          const isFilled = star <= displayValue;
          return (
            <button
              key={star}
              type="button"
              role="radio"
              aria-checked={value === star}
              aria-label={`${star} ${star === 1 ? 'star' : 'stars'} — ${RATING_LABELS[star]}`}
              onMouseEnter={() => setHovered(star)}
              onFocus={() => setHovered(star)}
              onBlur={() => setHovered(0)}
              onClick={() => onChange(star)}
              className={`flex h-9 w-9 items-center justify-center rounded-lg transition hover:bg-brand-50 focus:outline-none focus:ring-2 focus:ring-brand-500/40 ${
                isFilled ? 'text-brand-600' : 'text-gray-300'
              }`}
            >
              <StarIcon className="h-5 w-5" />
            </button>
          );
        })}
      </div>

      <span className="text-xs font-medium text-gray-600">
        {displayValue > 0
          ? `${displayValue} / 5 — ${RATING_LABELS[displayValue]}`
          : 'Tap a star to rate'}
      </span>
    </div>
  );
}
