import { useMemo, useState } from 'react';
import { REPAIR_CATEGORIES } from '../../data/repairs';
import type {
  RecommendationReport,
  RepairCategory,
  RepairRecommendation,
  ReportReason,
} from '../../types/repair';
import { CATEGORY_ICONS } from '../categoryIcons';
import {
  CheckBadgeIcon,
  CloseIcon,
  FlagIcon,
  MapPinIcon,
  SearchIcon,
  ShieldIcon,
  StarIcon,
  TrashIcon,
} from '../Icons';

type AdminTab = 'submissions' | 'manage' | 'reports';

const REASON_LABELS: Record<ReportReason, string> = {
  incorrect: 'Incorrect information',
  duplicate: 'Duplicate listing',
  inappropriate: 'Inappropriate content',
};

interface AdminDashboardSectionProps {
  recommendations: RepairRecommendation[];
  reports: RecommendationReport[];
  onApprove: (id: string) => void;
  onToggleVerify: (id: string) => void;
  onRequestRemove: (id: string) => void;
  onDismissReport: (reportId: string) => void;
  onResolveReport: (reportId: string) => void;
  onSelectRecommendation: (id: string) => void;
}

export function AdminDashboardSection({
  recommendations,
  reports,
  onApprove,
  onToggleVerify,
  onRequestRemove,
  onDismissReport,
  onResolveReport,
  onSelectRecommendation,
}: AdminDashboardSectionProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('submissions');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<RepairCategory>('All');

  const pendingSubmissions = useMemo(
    () =>
      recommendations.filter((item) => item.moderationStatus === 'pending'),
    [recommendations]
  );

  const openReports = useMemo(
    () => reports.filter((report) => report.status === 'open'),
    [reports]
  );

  const verifiedCount = useMemo(
    () => recommendations.filter((item) => item.verified).length,
    [recommendations]
  );

  const managedListings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return recommendations.filter((item) => {
      const matchesCat =
        categoryFilter === 'All' || item.category === categoryFilter;
      const matchesQuery =
        q.length === 0 ||
        item.title.toLowerCase().includes(q) ||
        item.name.toLowerCase().includes(q) ||
        item.neighborhood.toLowerCase().includes(q) ||
        item.recommendedBy.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [categoryFilter, recommendations, searchQuery]);

  const recommendationMap = useMemo(() => {
    const map = new Map<string, RepairRecommendation>();
    for (const item of recommendations) {
      map.set(item.id, item);
    }
    return map;
  }, [recommendations]);

  return (
    <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      {/* Admin header & KPI summary */}
      <div className="rounded-3xl border border-gray-200 bg-white p-5 shadow-xs sm:p-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3.5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-xs">
              <ShieldIcon className="h-6 w-6" />
            </span>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-700">
                Moderation workspace
              </p>
              <h1 className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">
                Admin dashboard
              </h1>
              <p className="text-xs text-gray-500 sm:text-sm">
                Review submissions, manage listings, and act on community reports.
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-600 sm:self-center">
            <FlagIcon className="h-3.5 w-3.5 text-brand-600" />
            {openReports.length} open{' '}
            {openReports.length === 1 ? 'report' : 'reports'}
          </span>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <button
            type="button"
            onClick={() => setActiveTab('submissions')}
            className={`rounded-2xl border p-4 text-left transition ${
              activeTab === 'submissions'
                ? 'border-brand-500 bg-brand-50 ring-2 ring-brand-100'
                : 'border-gray-200 bg-gray-50 hover:border-brand-200 hover:bg-white'
            }`}
          >
            <p className="text-xs font-medium text-gray-500">
              Pending review
            </p>
            <p className="mt-1 text-2xl font-bold text-brand-700">
              {pendingSubmissions.length}
            </p>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('manage')}
            className={`rounded-2xl border p-4 text-left transition ${
              activeTab === 'manage'
                ? 'border-brand-500 bg-brand-50 ring-2 ring-brand-100'
                : 'border-gray-200 bg-gray-50 hover:border-brand-200 hover:bg-white'
            }`}
          >
            <p className="text-xs font-medium text-gray-500">All listings</p>
            <p className="mt-1 text-2xl font-bold text-gray-900">
              {recommendations.length}
            </p>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('reports')}
            className={`rounded-2xl border p-4 text-left transition ${
              activeTab === 'reports'
                ? 'border-brand-500 bg-brand-50 ring-2 ring-brand-100'
                : 'border-gray-200 bg-gray-50 hover:border-brand-200 hover:bg-white'
            }`}
          >
            <p className="text-xs font-medium text-gray-500">Open reports</p>
            <p className="mt-1 text-2xl font-bold text-red-600">
              {openReports.length}
            </p>
          </button>

          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4">
            <p className="text-xs font-medium text-gray-500">Verified picks</p>
            <p className="mt-1 text-2xl font-bold text-brand-700">
              {verifiedCount}
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {(
          [
            {
              id: 'submissions',
              label: 'Review submissions',
              count: pendingSubmissions.length,
            },
            {
              id: 'manage',
              label: 'Manage recommendations',
              count: recommendations.length,
            },
            {
              id: 'reports',
              label: 'Reports queue',
              count: openReports.length,
            },
          ] as Array<{ id: AdminTab; label: string; count: number }>
        ).map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex h-10 items-center gap-2 rounded-full px-4 text-xs font-semibold transition ${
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
        {activeTab === 'submissions' && (
          <>
            {pendingSubmissions.length > 0 ? (
              <div className="space-y-4">
                {pendingSubmissions.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xs"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-700 ring-1 ring-inset ring-brand-100">
                            {CATEGORY_ICONS[item.category]}
                            <span>{item.category}</span>
                          </span>
                          <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-[11px] font-semibold text-gray-600">
                            Pending review
                          </span>
                        </div>

                        <h2 className="mt-2.5 text-base font-semibold text-gray-900 sm:text-lg">
                          {item.title}
                        </h2>
                        <p className="mt-0.5 text-xs font-medium text-brand-700">
                          {item.name} · {item.repairType}
                        </p>

                        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500">
                          <span className="inline-flex items-center gap-1">
                            <MapPinIcon className="h-3.5 w-3.5 text-gray-400" />
                            {item.neighborhood}
                          </span>
                          <span>
                            By {item.recommendedBy} ({item.postedAt})
                          </span>
                        </div>

                        <p className="mt-2.5 text-sm leading-relaxed text-gray-600">
                          {item.summary}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-gray-100 pt-4">
                      <button
                        type="button"
                        onClick={() => onApprove(item.id)}
                        className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-brand-600 px-4 text-xs font-semibold text-white shadow-xs transition hover:bg-brand-700"
                      >
                        <CheckBadgeIcon className="h-4 w-4" />
                        <span>Approve & verify</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectRecommendation(item.id)}
                        className="inline-flex h-9 items-center rounded-xl border border-gray-200 bg-white px-3.5 text-xs font-semibold text-gray-700 transition hover:bg-gray-50"
                      >
                        View details
                      </button>
                      <button
                        type="button"
                        onClick={() => onRequestRemove(item.id)}
                        className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-red-200 bg-red-50/70 px-3.5 text-xs font-semibold text-red-700 transition hover:bg-red-100 sm:ml-auto"
                      >
                        <TrashIcon className="h-3.5 w-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-12 text-center">
                <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                  <CheckBadgeIcon className="h-5 w-5" />
                </span>
                <p className="mt-3 text-sm font-semibold text-gray-900">
                  All submissions reviewed
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  New community recommendations will appear here for review.
                </p>
              </div>
            )}
          </>
        )}

        {activeTab === 'manage' && (
          <div className="space-y-4">
            <div className="flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center">
              <div className="flex h-10 flex-1 items-center rounded-xl border border-gray-200 bg-gray-50 px-3 focus-within:border-brand-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-brand-50">
                <SearchIcon className="h-4 w-4 shrink-0 text-gray-400" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Filter by title, shop, location, or contributor..."
                  aria-label="Filter recommendations in admin"
                  className="ml-2 w-full bg-transparent text-xs text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear filter"
                    className="rounded-lg p-1 text-gray-400 hover:bg-gray-100"
                  >
                    <CloseIcon className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <select
                value={categoryFilter}
                onChange={(event) =>
                  setCategoryFilter(event.target.value as RepairCategory)
                }
                aria-label="Filter by category"
                className="h-10 rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs font-medium text-gray-800 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-50"
              >
                {REPAIR_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xs">
              {managedListings.length > 0 ? (
                <ul className="divide-y divide-gray-100">
                  {managedListings.map((item) => (
                    <li
                      key={item.id}
                      className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onSelectRecommendation(item.id)}
                            className="truncate text-left text-sm font-semibold text-gray-900 hover:text-brand-700 hover:underline"
                          >
                            {item.title}
                          </button>
                          {item.verified && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-semibold text-brand-700">
                              <CheckBadgeIcon className="h-3 w-3" />
                              Verified
                            </span>
                          )}
                          {item.moderationStatus === 'pending' && (
                            <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-semibold text-gray-600">
                              Pending
                            </span>
                          )}
                        </div>
                        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500">
                          <span>{item.name}</span>
                          <span>{item.category}</span>
                          <span className="inline-flex items-center gap-1">
                            <MapPinIcon className="h-3 w-3 text-gray-400" />
                            {item.neighborhood}
                          </span>
                          <span className="inline-flex items-center gap-1 font-medium text-gray-700">
                            <StarIcon className="h-3 w-3 text-brand-600" />
                            {item.rating.toFixed(1)}
                          </span>
                        </div>
                      </div>

                      <div className="flex shrink-0 flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => onToggleVerify(item.id)}
                          className={`inline-flex h-8 items-center gap-1 rounded-lg px-3 text-xs font-semibold transition ${
                            item.verified
                              ? 'border border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
                              : 'bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-200 hover:bg-brand-100'
                          }`}
                        >
                          <CheckBadgeIcon className="h-3.5 w-3.5" />
                          <span>{item.verified ? 'Unverify' : 'Verify'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onRequestRemove(item.id)}
                          className="inline-flex h-8 items-center gap-1 rounded-lg border border-red-200 bg-red-50/70 px-3 text-xs font-semibold text-red-700 transition hover:bg-red-100"
                        >
                          <TrashIcon className="h-3.5 w-3.5" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-6 py-10 text-center text-xs text-gray-500">
                  No recommendations match your admin filter.
                </p>
              )}
            </div>
          </div>
        )}

        {activeTab === 'reports' && (
          <>
            {reports.length > 0 ? (
              <div className="space-y-4">
                {reports.map((report) => {
                  const target = recommendationMap.get(report.recommendationId);
                  const isOpen = report.status === 'open';

                  return (
                    <article
                      key={report.id}
                      className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700 ring-1 ring-inset ring-red-100">
                            <FlagIcon className="h-3.5 w-3.5" />
                            <span>{REASON_LABELS[report.reason]}</span>
                          </span>
                          <span className="text-xs text-gray-400">
                            Reported {report.createdAt}
                          </span>
                        </div>

                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                            isOpen
                              ? 'bg-gray-900 text-white'
                              : report.status === 'resolved'
                                ? 'bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-100'
                                : 'bg-gray-100 text-gray-600'
                          }`}
                        >
                          {report.status}
                        </span>
                      </div>

                      <div className="mt-3 rounded-xl bg-gray-50 p-3.5 ring-1 ring-inset ring-gray-200">
                        {target ? (
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div>
                              <p className="text-sm font-semibold text-gray-900">
                                {target.title}
                              </p>
                              <p className="mt-0.5 text-xs text-gray-500">
                                {target.name} · {target.category} ·{' '}
                                {target.neighborhood}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onSelectRecommendation(target.id)}
                              className="text-xs font-semibold text-brand-700 hover:underline"
                            >
                              Inspect listing
                            </button>
                          </div>
                        ) : (
                          <p className="text-xs italic text-gray-500">
                            This recommendation has been removed.
                          </p>
                        )}
                      </div>

                      {report.details && (
                        <p className="mt-3 text-xs leading-relaxed text-gray-600 sm:text-sm">
                          <strong className="font-semibold text-gray-800">
                            Note:
                          </strong>{' '}
                          {report.details}
                        </p>
                      )}

                      {isOpen && (
                        <div className="mt-4 flex flex-wrap gap-2 border-t border-gray-100 pt-4">
                          {target && (
                            <button
                              type="button"
                              onClick={() => onRequestRemove(target.id)}
                              className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-red-600 px-4 text-xs font-semibold text-white shadow-xs transition hover:bg-red-700"
                            >
                              <TrashIcon className="h-3.5 w-3.5" />
                              <span>Remove content</span>
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => onResolveReport(report.id)}
                            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-brand-200 bg-brand-50 px-3.5 text-xs font-semibold text-brand-700 transition hover:bg-brand-100"
                          >
                            <CheckBadgeIcon className="h-4 w-4" />
                            <span>Mark resolved</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onDismissReport(report.id)}
                            className="inline-flex h-9 items-center rounded-xl border border-gray-200 bg-white px-3.5 text-xs font-semibold text-gray-600 transition hover:bg-gray-50"
                          >
                            Dismiss report
                          </button>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-12 text-center">
                <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                  <FlagIcon className="h-5 w-5" />
                </span>
                <p className="mt-3 text-sm font-semibold text-gray-900">
                  No reports submitted
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Community reports for incorrect, duplicate, or inappropriate content will appear here.
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
