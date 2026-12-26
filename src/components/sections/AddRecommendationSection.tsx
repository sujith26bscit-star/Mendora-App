import { useState, type FormEvent } from 'react';
import { REPAIR_CATEGORIES } from '../../data/repairs';
import type { RepairCategory, RepairRecommendation } from '../../types/repair';
import { CheckBadgeIcon, PlusIcon } from '../Icons';

type ShopCategory = Exclude<RepairCategory, 'All'>;

const SHOP_CATEGORIES = REPAIR_CATEGORIES.filter(
  (category): category is ShopCategory => category !== 'All'
);

interface AddRecommendationSectionProps {
  onAddRecommendation: (recommendation: RepairRecommendation) => void;
  onViewExplore: () => void;
}

export function AddRecommendationSection({
  onAddRecommendation,
  onViewExplore,
}: AddRecommendationSectionProps) {
  const [title, setTitle] = useState('');
  const [repairType, setRepairType] = useState('');
  const [name, setName] = useState('');
  const [category, setCategory] = useState<ShopCategory>('Electronics');
  const [neighborhood, setNeighborhood] = useState('');
  const [turnaround, setTurnaround] = useState('Same day');
  const [rating, setRating] = useState('5');
  const [summary, setSummary] = useState('');
  const [recommendedBy, setRecommendedBy] = useState('');
  const [error, setError] = useState('');
  const [submittedName, setSubmittedName] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim() || !neighborhood.trim() || !summary.trim()) {
      setError('Please enter the shop name, neighborhood, and a short tip.');
      return;
    }

    const newItem: RepairRecommendation = {
      id: `rep-${Date.now()}`,
      title: title.trim() || `${category} repair at ${name.trim()}`,
      repairType: repairType.trim() || `${category} service`,
      name: name.trim(),
      category,
      neighborhood: neighborhood.trim(),
      rating: Number(rating),
      reviewCount: 1,
      helpfulCount: 0,
      createdAt: Date.now(),
      turnaround: turnaround.trim() || '1–2 days',
      summary: summary.trim(),
      recommendedBy: recommendedBy.trim() || 'Neighbor',
      contributorRole: 'Community member',
      postedAt: 'Just now',
      verified: false,
    };

    onAddRecommendation(newItem);
    setSubmittedName(newItem.title);
    setError('');
    setTitle('');
    setRepairType('');
    setName('');
    setNeighborhood('');
    setSummary('');
    setRecommendedBy('');
    setRating('5');
    setTurnaround('Same day');
  };

  return (
    <section className="mx-auto max-w-2xl px-4 py-6 sm:px-6 sm:py-10">
      <div className="rounded-3xl border border-gray-200 bg-white p-5 shadow-xs sm:p-8">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
            <PlusIcon className="h-5 w-5" />
          </span>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">
              Add a recommendation
            </h1>
            <p className="text-xs text-gray-500 sm:text-sm">
              Share a reliable local repair shop with your community.
            </p>
          </div>
        </div>

        {submittedName && (
          <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-brand-200 bg-brand-50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-2.5 text-sm text-brand-800">
              <CheckBadgeIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
              <p>
                Added <strong className="font-semibold">{submittedName}</strong>{' '}
                to the community list.
              </p>
            </div>
            <button
              type="button"
              onClick={onViewExplore}
              className="inline-flex h-9 shrink-0 items-center justify-center rounded-xl bg-brand-600 px-3.5 text-xs font-semibold text-white transition hover:bg-brand-700"
            >
              View in Explore
            </button>
          </div>
        )}

        {error && (
          <p
            role="alert"
            className="mt-5 rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-xs font-medium text-gray-700"
          >
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="repair-title"
                className="mb-1.5 block text-xs font-semibold text-gray-700"
              >
                Recommendation title (optional)
              </label>
              <input
                id="repair-title"
                type="text"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="e.g. Laptop screen & hinge fix"
                className="h-11 w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-50"
              />
            </div>

            <div>
              <label
                htmlFor="repair-type"
                className="mb-1.5 block text-xs font-semibold text-gray-700"
              >
                Repair type (optional)
              </label>
              <input
                id="repair-type"
                type="text"
                value={repairType}
                onChange={(event) => setRepairType(event.target.value)}
                placeholder="e.g. Battery replacement"
                className="h-11 w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-50"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="shop-name"
                className="mb-1.5 block text-xs font-semibold text-gray-700"
              >
                Shop name *
              </label>
              <input
                id="shop-name"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="e.g. QuickFix Watch & Key"
                className="h-11 w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-50"
              />
            </div>

            <div>
              <label
                htmlFor="shop-category"
                className="mb-1.5 block text-xs font-semibold text-gray-700"
              >
                Category
              </label>
              <select
                id="shop-category"
                value={category}
                onChange={(event) =>
                  setCategory(event.target.value as ShopCategory)
                }
                className="h-11 w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 text-sm text-gray-900 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-50"
              >
                {SHOP_CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label
                htmlFor="shop-neighborhood"
                className="mb-1.5 block text-xs font-semibold text-gray-700"
              >
                Neighborhood *
              </label>
              <input
                id="shop-neighborhood"
                type="text"
                value={neighborhood}
                onChange={(event) => setNeighborhood(event.target.value)}
                placeholder="e.g. Koramangala"
                className="h-11 w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-50"
              />
            </div>

            <div>
              <label
                htmlFor="shop-turnaround"
                className="mb-1.5 block text-xs font-semibold text-gray-700"
              >
                Turnaround
              </label>
              <input
                id="shop-turnaround"
                type="text"
                value={turnaround}
                onChange={(event) => setTurnaround(event.target.value)}
                placeholder="Same day"
                className="h-11 w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-50"
              />
            </div>

            <div>
              <label
                htmlFor="shop-rating"
                className="mb-1.5 block text-xs font-semibold text-gray-700"
              >
                Rating
              </label>
              <select
                id="shop-rating"
                value={rating}
                onChange={(event) => setRating(event.target.value)}
                className="h-11 w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 text-sm text-gray-900 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-50"
              >
                <option value="5">5.0 — Excellent</option>
                <option value="4.5">4.5 — Very good</option>
                <option value="4">4.0 — Good</option>
                <option value="3.5">3.5 — Fair</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="shop-summary"
              className="mb-1.5 block text-xs font-semibold text-gray-700"
            >
              What did they repair well? *
            </label>
            <textarea
              id="shop-summary"
              rows={3}
              value={summary}
              onChange={(event) => setSummary(event.target.value)}
              placeholder="Share pricing honesty, turnaround, or helpful details for neighbors..."
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-50"
            />
          </div>

          <div>
            <label
              htmlFor="recommender-name"
              className="mb-1.5 block text-xs font-semibold text-gray-700"
            >
              Your name (optional)
            </label>
            <input
              id="recommender-name"
              type="text"
              value={recommendedBy}
              onChange={(event) => setRecommendedBy(event.target.value)}
              placeholder="e.g. Priya S."
              className="h-11 w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-50"
            />
          </div>

          <button
            type="submit"
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-brand-600 px-5 text-sm font-semibold text-white shadow-xs transition hover:bg-brand-700 sm:w-auto sm:px-7"
          >
            <PlusIcon className="h-4 w-4" />
            <span>Submit recommendation</span>
          </button>
        </form>
      </div>
    </section>
  );
}
