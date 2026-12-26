import { useState, type ReactNode } from 'react';
import type { ActivityItem, ActivityType } from '../../types/activity';
import type { AuthUser } from '../../types/auth';
import type { AppSection } from '../../types/navigation';
import type {
  GuideStatus,
  RepairGuide,
  RepairRecommendation,
} from '../../types/repair';
import { getGuideStatusLabel } from '../../utils/guideProgress';
import { CATEGORY_ICONS } from '../categoryIcons';
import {
  ArrowRightIcon,
  BookmarkIcon,
  BookOpenIcon,
  CheckBadgeIcon,
  ClockIcon,
  FlagIcon,
  LogOutIcon,
  MailIcon,
  MessageIcon,
  PencilIcon,
  PlusIcon,
  ThumbsUpIcon,
  TrashIcon,
} from '../Icons';
import { RepairCard } from '../RepairCard';

type DashboardTab = 'submitted' | 'saved' | 'guides' | 'activity';

const ACTIVITY_ICONS: Record<ActivityType, ReactNode> = {
  submitted: <PlusIcon className="h-4 w-4" />,
  edited: <PencilIcon className="h-4 w-4" />,
  deleted: <TrashIcon className="h-4 w-4" />,
  saved: <BookmarkIcon className="h-4 w-4" filled />,
  voted: <ThumbsUpIcon className="h-4 w-4" />,
  reviewed: <MessageIcon className="h-4 w-4" />,
  guide: <CheckBadgeIcon className="h-4 w-4" />,
  reported: <FlagIcon className="h-4 w-4" />,
};

interface ProfileSectionProps {
  user: AuthUser;
  myRecommendations: RepairRecommendation[];
  savedRecommendations: RepairRecommendation[];
  allGuides: RepairGuide[];
  guideStatuses: Record<string, GuideStatus>;
  completedSteps: Record<string, number[]>;
  activities: ActivityItem[];
  onNavigate: (section: AppSection) => void;
  onSignOut: () => void;
  onSelectRecommendation: (id: string) => void;
  onEditRecommendation: (id: string) => void;
  onDeleteRecommendation: (id: string) => void;
  onToggleSave: (id: string) => void;
  onSelectGuide: (guideId: string) => void;
}

export function ProfileSection({
  user,
  myRecommendations,
  savedRecommendations,
  allGuides,
  guideStatuses,
  completedSteps,
  activities,
  onNavigate,
  onSignOut,
  onSelectRecommendation,
  onEditRecommendation,
  onDeleteRecommendation,
  onToggleSave,
  onSelectGuide,
}: ProfileSectionProps) {
  const [activeTab, setActiveTab] = useState<DashboardTab>('submitted');

  const initial = user.name.trim().charAt(0).toUpperCase() || 'M';
  const completedGuides = allGuides.filter(
    (guide) => guideStatuses[guide.id] === 'completed'
  );
  const inProgressGuides = allGuides.filter(
    (guide) => guideStatuses[guide.id] === 'in_progress'
  );
  const completionPercent =
    allGuides.length > 0
      ? Math.round((completedGuides.length / allGuides.length) * 100)
      : 0;

  const tabs: Array<{ id: DashboardTab; label: string; count: number }> = [
    { id: 'submitted', label: 'Submitted', count: myRecommendations.length },
    { id: 'saved', label: 'Saved repairs', count: savedRecommendations.length },
    { id: 'guides', label: 'Completed guides', count: completedGuides.length },
    { id: 'activity', label: 'Activity', count: activities.length },
  ];

  return (
    <section className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-10">
      {/* Personal header & KPI cards */}
      <div className="rounded-3xl border border-gray-200 bg-white p-5 shadow-xs sm:p-8">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-600 text-xl font-bold text-white shadow-xs"
              aria-hidden="true"
            >
              {initial}
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-700">
                Personal dashboard
              </p>
              <h1 className="truncate text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">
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

        {/* Clickable KPI summary tiles */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-2xl border p-4 text-left transition ${
                  isActive
                    ? 'border-brand-500 bg-brand-50 ring-2 ring-brand-100'
                    : 'border-gray-200 bg-gray-50 hover:border-brand-200 hover:bg-white'
                }`}
              >
                <p className="text-xs font-medium text-gray-500">{tab.label}</p>
                <p
                  className={`mt-1 text-2xl font-bold ${
                    isActive || tab.id === 'guides'
                      ? 'text-brand-700'
                      : 'text-gray-900'
                  }`}
                >
                  {tab.id === 'guides'
                    ? `${tab.count}/${allGuides.length}`
                    : tab.count}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Horizontal dashboard tab strip */}
      <div className="no-scrollbar -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:overflow-visible sm:px-0 sm:pb-0">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-full px-4 text-xs font-semibold transition ${
                isActive
                  ? 'bg-brand-600 text-white shadow-xs'
                  : 'border border-gray-200 bg-white text-gray-600 hover:border-brand-200 hover:bg-brand-50/60 hover:text-brand-700'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] leading-none ${
                  isActive
                    ? 'bg-white/20 text-white'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Tab content */}
      <div className="mt-5">
        {activeTab === 'submitted' && (
          <>
            {myRecommendations.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
              <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-10 text-center">
                <p className="text-sm font-semibold text-gray-900">
                  No submitted recommendations yet
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Share a repair shop you trust — you can edit or delete it anytime here.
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
          </>
        )}

        {activeTab === 'saved' && (
          <>
            {savedRecommendations.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {savedRecommendations.map((item) => (
                  <div key={item.id} className="flex flex-col gap-2">
                    <RepairCard
                      recommendation={item}
                      onSelect={onSelectRecommendation}
                    />
                    <button
                      type="button"
                      onClick={() => onToggleSave(item.id)}
                      className="inline-flex h-9 items-center justify-center gap-1.5 self-end rounded-xl border border-gray-200 bg-white px-3 text-xs font-semibold text-gray-600 transition hover:border-brand-200 hover:bg-brand-50/60 hover:text-brand-700"
                    >
                      <BookmarkIcon className="h-3.5 w-3.5 text-brand-600" filled />
                      <span>Remove from saved</span>
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-10 text-center">
                <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                  <BookmarkIcon className="h-5 w-5" />
                </span>
                <p className="mt-3 text-sm font-semibold text-gray-900">
                  No saved repairs yet
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Open any listing in Explore and tap Save to bookmark it here.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('explore')}
                  className="mt-4 inline-flex h-10 items-center gap-1.5 rounded-full bg-brand-600 px-5 text-xs font-semibold text-white transition hover:bg-brand-700"
                >
                  <span>Browse Explore</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </>
        )}

        {activeTab === 'guides' && (
          <div className="space-y-5">
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-bold text-gray-900">
                  Guide learning progress
                </h2>
                <span className="text-xs font-semibold text-brand-700">
                  {completedGuides.length} of {allGuides.length} completed (
                  {completionPercent}%)
                </span>
              </div>
              <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-gray-200">
                <div
                  className="h-full rounded-full bg-brand-600 transition-all duration-300"
                  style={{ width: `${completionPercent}%` }}
                />
              </div>
            </div>

            {completedGuides.length > 0 ? (
              <div>
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Completed guides
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {completedGuides.map((guide) => (
                    <button
                      key={guide.id}
                      type="button"
                      onClick={() => onSelectGuide(guide.id)}
                      className="flex flex-col rounded-2xl border border-gray-200 bg-white p-4 text-left shadow-xs transition hover:border-brand-200 hover:shadow-sm"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-medium text-brand-700">
                          {CATEGORY_ICONS[guide.category]}
                          <span>{guide.category}</span>
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-brand-600 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                          <CheckBadgeIcon className="h-3 w-3" />
                          <span>Completed</span>
                        </span>
                      </div>
                      <p className="mt-3 text-sm font-semibold text-gray-900">
                        {guide.title}
                      </p>
                      <p className="mt-1 inline-flex items-center gap-1 text-xs text-gray-500">
                        <ClockIcon className="h-3.5 w-3.5 text-gray-400" />
                        {guide.readTime}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-10 text-center">
                <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                  <BookOpenIcon className="h-5 w-5" />
                </span>
                <p className="mt-3 text-sm font-semibold text-gray-900">
                  No completed guides yet
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Follow a tutorial and mark it Completed to track it here.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('guides')}
                  className="mt-4 inline-flex h-10 items-center gap-1.5 rounded-full bg-brand-600 px-5 text-xs font-semibold text-white transition hover:bg-brand-700"
                >
                  <span>Open Repair Guides</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            {inProgressGuides.length > 0 && (
              <div>
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  In progress
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {inProgressGuides.map((guide) => {
                    const done = (completedSteps[guide.id] ?? []).length;
                    return (
                      <button
                        key={guide.id}
                        type="button"
                        onClick={() => onSelectGuide(guide.id)}
                        className="flex flex-col rounded-2xl border border-gray-200 bg-white p-4 text-left shadow-xs transition hover:border-brand-200"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-2.5 py-0.5 text-[11px] font-medium text-gray-700">
                            {CATEGORY_ICONS[guide.category]}
                            <span>{guide.category}</span>
                          </span>
                          <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-semibold text-brand-700">
                            {getGuideStatusLabel('in_progress')} ({done}/
                            {guide.steps.length})
                          </span>
                        </div>
                        <p className="mt-3 text-sm font-semibold text-gray-900">
                          {guide.title}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'activity' && (
          <>
            {activities.length > 0 ? (
              <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xs">
                <ul className="divide-y divide-gray-100">
                  {activities.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-start justify-between gap-3 p-4"
                    >
                      <div className="flex min-w-0 items-start gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                          {ACTIVITY_ICONS[item.type]}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-gray-900">
                            {item.title}
                          </p>
                          <p className="mt-0.5 text-xs text-gray-500">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 text-[11px] font-medium text-gray-400">
                        {item.timestamp}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-10 text-center">
                <p className="text-sm font-semibold text-gray-900">
                  No recent activity yet
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Your submissions, saved spots, votes, reviews, and guide progress will appear here.
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
