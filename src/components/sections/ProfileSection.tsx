import type { AuthUser } from '../../types/auth';
import type { AppSection } from '../../types/navigation';
import type { RepairRecommendation } from '../../types/repair';
import { LogOutIcon, MailIcon, PlusIcon } from '../Icons';
import { RepairCard } from '../RepairCard';

interface ProfileSectionProps {
  user: AuthUser;
  totalListings: number;
  myRecommendations: RepairRecommendation[];
  savedCount: number;
  completedGuidesCount: number;
  totalGuidesCount: number;
  onNavigate: (section: AppSection) => void;
  onSignOut: () => void;
  onSelectRecommendation: (id: string) => void;
  onEditRecommendation: (id: string) => void;
  onDeleteRecommendation: (id: string) => void;
}

export function ProfileSection({
  user,
  totalListings,
  myRecommendations,
  savedCount,
  completedGuidesCount,
  totalGuidesCount,
  onNavigate,
  onSignOut,
  onSelectRecommendation,
  onEditRecommendation,
  onDeleteRecommendation,
}: ProfileSectionProps) {
  const initial = user.name.trim().charAt(0).toUpperCase() || 'M';

  return (
    <section className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-10">
      <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-600 text-xl font-bold text-white shadow-xs"
              aria-hidden="true"
            >
              {initial}
            </span>
            <div className="min-w-0">
              <h1 className="truncate text-xl font-bold tracking-tight text-gray-900">
                {user.name}
              </h1>
              <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-gray-500">
                <MailIcon className="h-3.5 w-3.5 shrink-0 text-gray-400" />
                <span className="truncate">{user.email}</span>
              </p>
            </div>
          </div>

          <div className="flex w-full gap-2 sm:w-auto">
            <button
              type="button"
              onClick={() => onNavigate('add')}
              className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl bg-brand-600 px-4 text-xs font-semibold text-white transition hover:bg-brand-700 sm:flex-initial"
            >
              <PlusIcon className="h-4 w-4" />
              <span>Add spot</span>
            </button>
            <button
              type="button"
              onClick={onSignOut}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-gray-200 bg-white px-3.5 text-xs font-semibold text-gray-600 transition hover:bg-gray-50 hover:text-gray-900"
            >
              <LogOutIcon className="h-4 w-4" />
              <span>Log out</span>
            </button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl bg-gray-50 p-4 ring-1 ring-inset ring-gray-200">
            <p className="text-xs text-gray-500">Added by you</p>
            <p className="mt-1 text-2xl font-bold text-brand-700">
              {myRecommendations.length}
            </p>
          </div>
          <div className="rounded-2xl bg-gray-50 p-4 ring-1 ring-inset ring-gray-200">
            <p className="text-xs text-gray-500">Saved spots</p>
            <p className="mt-1 text-2xl font-bold text-gray-900">{savedCount}</p>
          </div>
          <div className="rounded-2xl bg-brand-50 p-4 ring-1 ring-inset ring-brand-100">
            <p className="text-xs text-brand-700">Guides done</p>
            <p className="mt-1 text-2xl font-bold text-brand-800">
              {completedGuidesCount}/{totalGuidesCount}
            </p>
          </div>
          <div className="rounded-2xl bg-gray-50 p-4 ring-1 ring-inset ring-gray-200">
            <p className="text-xs text-gray-500">Total listings</p>
            <p className="mt-1 text-2xl font-bold text-gray-900">
              {totalListings}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-base font-semibold tracking-tight text-gray-900 sm:text-lg">
          Your shared recommendations
        </h2>

        {myRecommendations.length > 0 ? (
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {myRecommendations.map((item) => (
              <RepairCard
                key={item.id}
                recommendation={item}
                onSelect={onSelectRecommendation}
                onEdit={onEditRecommendation}
                onDelete={onDeleteRecommendation}
              />
            ))}
          </div>
        ) : (
          <div className="mt-4 rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-10 text-center">
            <p className="text-sm font-semibold text-gray-900">
              No recommendations shared yet
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Add a repair shop you trust and it will appear here and in Explore.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('add')}
              className="mt-4 inline-flex h-10 items-center gap-1.5 rounded-full bg-brand-600 px-5 text-xs font-semibold text-white transition hover:bg-brand-700"
            >
              <PlusIcon className="h-4 w-4" />
              <span>Share your first shop</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
