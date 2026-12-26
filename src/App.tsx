import { useCallback, useEffect, useMemo, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { ConfirmDialog } from './components/ConfirmDialog';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ReportDialog } from './components/ReportDialog';
import { SplashScreen } from './components/SplashScreen';
import { AddRecommendationSection } from './components/sections/AddRecommendationSection';
import { AdminDashboardSection } from './components/sections/AdminDashboardSection';
import { AuthSection } from './components/sections/AuthSection';
import { ExploreSection } from './components/sections/ExploreSection';
import { GuideDetailSection } from './components/sections/GuideDetailSection';
import { GuidesSection } from './components/sections/GuidesSection';
import { HomeSection } from './components/sections/HomeSection';
import { ProfileSection } from './components/sections/ProfileSection';
import { RecommendationDetailSection } from './components/sections/RecommendationDetailSection';
import { REPAIR_GUIDES } from './data/guides';
import { SAMPLE_RECOMMENDATIONS, SAMPLE_REPORTS } from './data/repairs';
import type { ActivityItem, ActivityType } from './types/activity';
import type { AuthMode, AuthUser } from './types/auth';
import type { AppSection } from './types/navigation';
import type {
  GuideStatus,
  RecommendationReport,
  RepairCategory,
  RepairRecommendation,
  RepairReview,
  ReportReason,
  VoteChoice,
} from './types/repair';
import { loadSavedIds, saveSavedIds } from './utils/bookmarks';
import {
  getGuideStatusLabel,
  loadGuideProgress,
  saveGuideProgress,
} from './utils/guideProgress';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [activeSection, setActiveSection] = useState<AppSection>('home');
  const [user, setUser] = useState<AuthUser | null>(null);
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [recommendations, setRecommendations] = useState<RepairRecommendation[]>(
    SAMPLE_RECOMMENDATIONS
  );
  const [exploreCategory, setExploreCategory] = useState<RepairCategory>('All');
  const [exploreLocation, setExploreLocation] = useState('All');
  const [exploreMinRating, setExploreMinRating] = useState(0);
  const [exploreQuery, setExploreQuery] = useState('');
  const [userVotes, setUserVotes] = useState<Record<string, VoteChoice>>({});
  const [savedIds, setSavedIds] = useState<string[]>(() => loadSavedIds());
  const [submittedIds, setSubmittedIds] = useState<string[]>([]);
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [reportingId, setReportingId] = useState<string | null>(null);
  const [reports, setReports] = useState<RecommendationReport[]>(SAMPLE_REPORTS);
  const [reportBanner, setReportBanner] = useState('');
  const [selectedGuideId, setSelectedGuideId] = useState<string | null>(null);
  const [initialGuideProgress] = useState(() => loadGuideProgress());
  const [guideStatuses, setGuideStatuses] = useState<
    Record<string, GuideStatus>
  >(initialGuideProgress.statuses);
  const [completedGuideSteps, setCompletedGuideSteps] = useState<
    Record<string, number[]>
  >(initialGuideProgress.steps);
  const [checkedGuideTools, setCheckedGuideTools] = useState<
    Record<string, number[]>
  >(initialGuideProgress.tools);

  useEffect(() => {
    saveGuideProgress({
      statuses: guideStatuses,
      steps: completedGuideSteps,
      tools: checkedGuideTools,
    });
  }, [guideStatuses, completedGuideSteps, checkedGuideTools]);

  useEffect(() => {
    saveSavedIds(savedIds);
  }, [savedIds]);

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
  }, []);

  const recordActivity = useCallback(
    (type: ActivityType, title: string, detail: string) => {
      const timestamp = new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      });
      setActivities((prev) => [
        { id: `act-${Date.now()}-${prev.length}`, type, title, detail, timestamp },
        ...prev.slice(0, 19),
      ]);
    },
    []
  );

  const myRecommendations = useMemo(
    () => recommendations.filter((item) => submittedIds.includes(item.id)),
    [recommendations, submittedIds]
  );

  const savedRecommendations = useMemo(
    () => recommendations.filter((item) => savedIds.includes(item.id)),
    [recommendations, savedIds]
  );

  const selectedRecommendation = useMemo(
    () => recommendations.find((item) => item.id === selectedId) ?? null,
    [recommendations, selectedId]
  );

  const editingRecommendation = useMemo(
    () => recommendations.find((item) => item.id === editingId) ?? null,
    [recommendations, editingId]
  );

  const deletingRecommendation = useMemo(
    () => recommendations.find((item) => item.id === deletingId) ?? null,
    [recommendations, deletingId]
  );

  const reportingRecommendation = useMemo(
    () => recommendations.find((item) => item.id === reportingId) ?? null,
    [recommendations, reportingId]
  );

  const reportedIds = useMemo(
    () =>
      reports
        .filter((report) => report.status === 'open')
        .map((report) => report.recommendationId),
    [reports]
  );

  const adminAlertCount = useMemo(() => {
    const pendingCount = recommendations.filter(
      (item) => item.moderationStatus === 'pending'
    ).length;
    const openReportsCount = reports.filter(
      (report) => report.status === 'open'
    ).length;
    return pendingCount + openReportsCount;
  }, [recommendations, reports]);

  const selectedGuideIndex = useMemo(
    () => REPAIR_GUIDES.findIndex((guide) => guide.id === selectedGuideId),
    [selectedGuideId]
  );
  const selectedGuide =
    selectedGuideIndex >= 0 ? REPAIR_GUIDES[selectedGuideIndex] : null;
  const previousGuide =
    selectedGuideIndex > 0 ? REPAIR_GUIDES[selectedGuideIndex - 1] : null;
  const nextGuide =
    selectedGuideIndex >= 0 && selectedGuideIndex < REPAIR_GUIDES.length - 1
      ? REPAIR_GUIDES[selectedGuideIndex + 1]
      : null;

  const handleNavigate = (section: AppSection) => {
    setSelectedId(null);
    setSelectedGuideId(null);
    if (section !== 'add') {
      setEditingId(null);
    }
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectGuide = (guideId: string) => {
    setSelectedId(null);
    setSelectedGuideId(guideId);
    setActiveSection('guides');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleGuideStep = (guideId: string, stepIndex: number) => {
    const guide = REPAIR_GUIDES.find((item) => item.id === guideId);
    const current = completedGuideSteps[guideId] ?? [];
    const next = current.includes(stepIndex)
      ? current.filter((idx) => idx !== stepIndex)
      : [...current, stepIndex];

    setCompletedGuideSteps((prev) => ({ ...prev, [guideId]: next }));

    if (guide) {
      const nextStatus: GuideStatus =
        next.length === guide.steps.length
          ? 'completed'
          : next.length > 0
            ? 'in_progress'
            : 'not_started';
      setGuideStatuses((prev) => ({ ...prev, [guideId]: nextStatus }));
      if (nextStatus !== (guideStatuses[guideId] ?? 'not_started')) {
        recordActivity(
          'guide',
          `Guide marked ${getGuideStatusLabel(nextStatus)}`,
          guide.title
        );
      }
    }
  };

  const handleToggleGuideTool = (guideId: string, toolIndex: number) => {
    setCheckedGuideTools((prev) => {
      const current = prev[guideId] ?? [];
      const next = current.includes(toolIndex)
        ? current.filter((idx) => idx !== toolIndex)
        : [...current, toolIndex];
      return { ...prev, [guideId]: next };
    });
  };

  const handleGuideStatusChange = (guideId: string, status: GuideStatus) => {
    const guide = REPAIR_GUIDES.find((item) => item.id === guideId);
    setGuideStatuses((prev) => ({ ...prev, [guideId]: status }));

    if (status === 'not_started') {
      setCompletedGuideSteps((prev) => ({ ...prev, [guideId]: [] }));
    } else if (status === 'completed' && guide) {
      setCompletedGuideSteps((prev) => ({
        ...prev,
        [guideId]: guide.steps.map((_, idx) => idx),
      }));
    }

    if (guide && (guideStatuses[guideId] ?? 'not_started') !== status) {
      recordActivity(
        'guide',
        `Guide marked ${getGuideStatusLabel(status)}`,
        guide.title
      );
    }
  };

  const handleSelectRecommendation = (id: string) => {
    setSelectedId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSave = (id: string) => {
    const alreadySaved = savedIds.includes(id);
    const target = recommendations.find((item) => item.id === id);
    setSavedIds((prev) =>
      alreadySaved ? prev.filter((item) => item !== id) : [...prev, id]
    );
    if (target) {
      recordActivity(
        'saved',
        alreadySaved ? 'Removed saved repair' : 'Saved a repair spot',
        target.title
      );
    }
  };

  const handleAddReview = (recommendationId: string, review: RepairReview) => {
    const target = recommendations.find((item) => item.id === recommendationId);
    setRecommendations((prev) =>
      prev.map((item) => {
        if (item.id !== recommendationId) return item;
        const nextCount = item.reviewCount + 1;
        const nextRating = Number(
          ((item.rating * item.reviewCount + review.rating) / nextCount).toFixed(1)
        );
        return {
          ...item,
          rating: Math.min(5, Math.max(1, nextRating)),
          reviewCount: nextCount,
          reviews: [review, ...(item.reviews ?? [])],
        };
      })
    );
    if (target) {
      recordActivity(
        'reviewed',
        `Rated ${review.rating}/5 stars`,
        `${target.title} — "${review.comment}"`
      );
    }
  };

  const handleOpenAuth = () => {
    setAuthMode('login');
    handleNavigate('profile');
  };

  const handleAuthenticate = (authenticatedUser: AuthUser) => {
    setUser(authenticatedUser);
    handleNavigate('profile');
  };

  const handleSignOut = () => {
    setUser(null);
    setAuthMode('login');
  };

  const handleSelectCategory = (category: RepairCategory) => {
    setExploreCategory(category);
    setExploreLocation('All');
    setExploreMinRating(0);
    setExploreQuery('');
    handleNavigate('explore');
  };

  const handleDashboardSearch = (query: string) => {
    setExploreCategory('All');
    setExploreLocation('All');
    setExploreMinRating(0);
    setExploreQuery(query);
    handleNavigate('explore');
  };

  const handleVote = (id: string, vote: VoteChoice) => {
    const previousVote = userVotes[id];
    // Prevent duplicate votes on the same option
    if (previousVote === vote) {
      return;
    }

    const target = recommendations.find((item) => item.id === id);
    setUserVotes((prev) => ({ ...prev, [id]: vote }));
    if (target) {
      recordActivity(
        'voted',
        vote === 'helpful' ? 'Voted Helpful' : 'Voted Not Helpful',
        target.title
      );
    }
    setRecommendations((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;

        let helpfulDelta = 0;
        let notHelpfulDelta = 0;

        if (vote === 'helpful') {
          helpfulDelta = 1;
          if (previousVote === 'not_helpful') notHelpfulDelta = -1;
        } else {
          notHelpfulDelta = 1;
          if (previousVote === 'helpful') helpfulDelta = -1;
        }

        return {
          ...item,
          helpfulCount: Math.max(0, item.helpfulCount + helpfulDelta),
          notHelpfulCount: Math.max(0, item.notHelpfulCount + notHelpfulDelta),
        };
      })
    );
  };

  const handleAddRecommendation = (recommendation: RepairRecommendation) => {
    setRecommendations((prev) => [recommendation, ...prev]);
    setSubmittedIds((prev) => [recommendation.id, ...prev]);
    recordActivity(
      'submitted',
      'Submitted recommendation',
      `${recommendation.title} (${recommendation.neighborhood})`
    );
  };

  const handleStartEdit = (id: string) => {
    if (!submittedIds.includes(id)) return;
    setEditingId(id);
    setSelectedId(null);
    setActiveSection('add');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateRecommendation = (updated: RepairRecommendation) => {
    setRecommendations((prev) =>
      prev.map((item) => (item.id === updated.id ? updated : item))
    );
    recordActivity('edited', 'Edited recommendation', updated.title);
    setEditingId(null);
    setSelectedId(updated.id);
    setActiveSection(user ? 'profile' : 'explore');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    const idToRestore = editingId;
    setEditingId(null);
    if (idToRestore) {
      setSelectedId(idToRestore);
      setActiveSection(user ? 'profile' : 'explore');
    } else {
      setActiveSection('home');
    }
  };

  const handleRequestDelete = (id: string) => {
    if (!submittedIds.includes(id)) return;
    setDeletingId(id);
  };

  const handleAdminRequestRemove = (id: string) => {
    setDeletingId(id);
  };

  const handleApproveRecommendation = (id: string) => {
    setRecommendations((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, moderationStatus: 'approved', verified: true }
          : item
      )
    );
  };

  const handleToggleVerify = (id: string) => {
    setRecommendations((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, verified: !item.verified } : item
      )
    );
  };

  const handleDismissReport = (reportId: string) => {
    setReports((prev) =>
      prev.map((report) =>
        report.id === reportId ? { ...report, status: 'dismissed' } : report
      )
    );
  };

  const handleResolveReport = (reportId: string) => {
    setReports((prev) =>
      prev.map((report) =>
        report.id === reportId ? { ...report, status: 'resolved' } : report
      )
    );
  };

  const handleConfirmDelete = () => {
    if (!deletingId) return;
    const idToRemove = deletingId;
    const target = recommendations.find((item) => item.id === idToRemove);
    setRecommendations((prev) => prev.filter((item) => item.id !== idToRemove));
    setReports((prev) =>
      prev.map((report) =>
        report.recommendationId === idToRemove && report.status === 'open'
          ? { ...report, status: 'resolved' }
          : report
      )
    );
    if (target) {
      recordActivity('deleted', 'Deleted recommendation', target.title);
    }
    setSubmittedIds((prev) => prev.filter((id) => id !== idToRemove));
    setSavedIds((prev) => prev.filter((id) => id !== idToRemove));
    setUserVotes((prev) => {
      if (!(idToRemove in prev)) return prev;
      const next = { ...prev };
      delete next[idToRemove];
      return next;
    });
    if (selectedId === idToRemove) {
      setSelectedId(null);
    }
    if (editingId === idToRemove) {
      setEditingId(null);
    }
    if (reportingId === idToRemove) {
      setReportingId(null);
    }
    setDeletingId(null);
  };

  const handleRequestReport = (id: string) => {
    if (submittedIds.includes(id) || reportedIds.includes(id)) return;
    setReportingId(id);
  };

  const handleSubmitReport = (reason: ReportReason, details: string) => {
    if (!reportingId) return;
    const target = recommendations.find((item) => item.id === reportingId);
    const reasonLabels: Record<ReportReason, string> = {
      incorrect: 'Incorrect information',
      duplicate: 'Duplicate listing',
      inappropriate: 'Inappropriate content',
    };

    const newReport: RecommendationReport = {
      id: `rpt-${Date.now()}`,
      recommendationId: reportingId,
      reason,
      details,
      createdAt: 'Just now',
      status: 'open',
    };

    setReports((prev) => [newReport, ...prev]);
    if (target) {
      recordActivity(
        'reported',
        `Reported: ${reasonLabels[reason]}`,
        details ? `${target.title} — ${details}` : target.title
      );
    }
    setReportingId(null);
    setReportBanner('Thanks — your report has been submitted for review.');
    window.setTimeout(() => {
      setReportBanner('');
    }, 3500);
  };

  return (
    <>
      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}

      <div id="top" className="flex min-h-screen flex-col bg-gray-50 pb-20 md:pb-0">
        <Header
          activeSection={activeSection}
          user={user}
          adminAlertCount={adminAlertCount}
          onNavigate={handleNavigate}
          onOpenAuth={handleOpenAuth}
        />

        <main className="flex-1">
          {reportBanner && (
            <div className="mx-auto max-w-4xl px-4 pt-4 sm:px-6">
              <div
                role="status"
                className="rounded-2xl border border-brand-200 bg-brand-50 px-4 py-2.5 text-center text-xs font-semibold text-brand-800 shadow-xs"
              >
                {reportBanner}
              </div>
            </div>
          )}

              {selectedRecommendation ? (
            <RecommendationDetailSection
              key={selectedRecommendation.id}
              recommendation={selectedRecommendation}
              user={user}
              backLabel={
                activeSection === 'explore'
                  ? 'Back to Explore'
                  : activeSection === 'profile'
                    ? 'Back to Profile'
                    : activeSection === 'admin'
                      ? 'Back to Admin'
                      : 'Back to Home'
              }
              userVote={userVotes[selectedRecommendation.id]}
              isSaved={savedIds.includes(selectedRecommendation.id)}
              isOwner={submittedIds.includes(selectedRecommendation.id)}
              isReported={reportedIds.includes(selectedRecommendation.id)}
              onBack={() => setSelectedId(null)}
              onVote={handleVote}
              onToggleSave={handleToggleSave}
              onAddReview={handleAddReview}
              onEdit={handleStartEdit}
              onDelete={handleRequestDelete}
              onReport={handleRequestReport}
            />
          ) : (
            <>
              {activeSection === 'home' && (
                <HomeSection
                  user={user}
                  recommendations={recommendations}
                  savedIds={savedIds}
                  onNavigate={handleNavigate}
                  onSelectCategory={handleSelectCategory}
                  onSearch={handleDashboardSearch}
                  onToggleSave={handleToggleSave}
                  onSelectRecommendation={handleSelectRecommendation}
                />
              )}

              {activeSection === 'explore' && (
                <ExploreSection
                  recommendations={recommendations}
                  activeCategory={exploreCategory}
                  activeLocation={exploreLocation}
                  minRating={exploreMinRating}
                  query={exploreQuery}
                  userVotes={userVotes}
                  savedIds={savedIds}
                  onCategoryChange={setExploreCategory}
                  onLocationChange={setExploreLocation}
                  onMinRatingChange={setExploreMinRating}
                  onQueryChange={setExploreQuery}
                  onVote={handleVote}
                  onToggleSave={handleToggleSave}
                  onSelectRecommendation={handleSelectRecommendation}
                />
              )}

              {activeSection === 'add' && (
                <AddRecommendationSection
                  key={editingRecommendation?.id ?? 'new'}
                  user={user}
                  editingRecommendation={editingRecommendation}
                  onAddRecommendation={handleAddRecommendation}
                  onUpdateRecommendation={handleUpdateRecommendation}
                  onCancelEdit={handleCancelEdit}
                  onViewExplore={() => {
                    setEditingId(null);
                    setExploreCategory('All');
                    setExploreLocation('All');
                    setExploreMinRating(0);
                    setExploreQuery('');
                    handleNavigate('explore');
                  }}
                />
              )}

              {activeSection === 'guides' &&
                (selectedGuide ? (
                  <GuideDetailSection
                    guide={selectedGuide}
                    status={guideStatuses[selectedGuide.id] ?? 'not_started'}
                    doneStepIndices={completedGuideSteps[selectedGuide.id] ?? []}
                    checkedToolIndices={checkedGuideTools[selectedGuide.id] ?? []}
                    previousGuide={previousGuide}
                    nextGuide={nextGuide}
                    onBack={() => setSelectedGuideId(null)}
                    onToggleStep={handleToggleGuideStep}
                    onToggleTool={handleToggleGuideTool}
                    onStatusChange={handleGuideStatusChange}
                    onSelectGuide={handleSelectGuide}
                    onFindShops={handleSelectCategory}
                  />
                ) : (
                  <GuidesSection
                    guideStatuses={guideStatuses}
                    completedSteps={completedGuideSteps}
                    onSelectGuide={handleSelectGuide}
                  />
                ))}

              {activeSection === 'profile' &&
                (user ? (
                  <ProfileSection
                    user={user}
                    myRecommendations={myRecommendations}
                    savedRecommendations={savedRecommendations}
                    allGuides={REPAIR_GUIDES}
                    guideStatuses={guideStatuses}
                    completedSteps={completedGuideSteps}
                    activities={activities}
                    onNavigate={handleNavigate}
                    onSignOut={handleSignOut}
                    onSelectRecommendation={handleSelectRecommendation}
                    onEditRecommendation={handleStartEdit}
                    onDeleteRecommendation={handleRequestDelete}
                    onToggleSave={handleToggleSave}
                    onSelectGuide={handleSelectGuide}
                  />
                ) : (
                  <AuthSection
                    mode={authMode}
                    onModeChange={setAuthMode}
                    onAuthenticate={handleAuthenticate}
                  />
                ))}

              {activeSection === 'admin' && (
                <AdminDashboardSection
                  recommendations={recommendations}
                  reports={reports}
                  onApprove={handleApproveRecommendation}
                  onToggleVerify={handleToggleVerify}
                  onRequestRemove={handleAdminRequestRemove}
                  onDismissReport={handleDismissReport}
                  onResolveReport={handleResolveReport}
                  onSelectRecommendation={handleSelectRecommendation}
                />
              )}
            </>
          )}
        </main>

        <Footer />
        <BottomNav activeSection={activeSection} onNavigate={handleNavigate} />

        {deletingRecommendation && (
          <ConfirmDialog
            title="Delete recommendation?"
            description={`Are you sure you want to delete "${deletingRecommendation.title}"? This will remove your recommendation from Mendora and cannot be undone.`}
            confirmLabel="Delete"
            onConfirm={handleConfirmDelete}
            onCancel={() => setDeletingId(null)}
          />
        )}

        {reportingRecommendation && (
          <ReportDialog
            recommendationTitle={reportingRecommendation.title}
            onSubmit={handleSubmitReport}
            onCancel={() => setReportingId(null)}
          />
        )}
      </div>
    </>
  );
}
