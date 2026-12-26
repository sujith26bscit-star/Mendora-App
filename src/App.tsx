import { useCallback, useMemo, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { SplashScreen } from './components/SplashScreen';
import { AddRecommendationSection } from './components/sections/AddRecommendationSection';
import { AuthSection } from './components/sections/AuthSection';
import { ExploreSection } from './components/sections/ExploreSection';
import { GuidesSection } from './components/sections/GuidesSection';
import { HomeSection } from './components/sections/HomeSection';
import { ProfileSection } from './components/sections/ProfileSection';
import { SAMPLE_RECOMMENDATIONS } from './data/repairs';
import type { AuthMode, AuthUser } from './types/auth';
import type { AppSection } from './types/navigation';
import type { RepairCategory, RepairRecommendation } from './types/repair';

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
  const [exploreQuery, setExploreQuery] = useState('');
  const [submittedIds, setSubmittedIds] = useState<string[]>([]);

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
  }, []);

  const myRecommendations = useMemo(
    () => recommendations.filter((item) => submittedIds.includes(item.id)),
    [recommendations, submittedIds]
  );

  const handleNavigate = (section: AppSection) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
    setExploreQuery('');
    handleNavigate('explore');
  };

  const handleDashboardSearch = (query: string) => {
    setExploreCategory('All');
    setExploreLocation('All');
    setExploreQuery(query);
    handleNavigate('explore');
  };

  const handleAddRecommendation = (recommendation: RepairRecommendation) => {
    setRecommendations((prev) => [recommendation, ...prev]);
    setSubmittedIds((prev) => [recommendation.id, ...prev]);
  };

  return (
    <>
      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}

      <div id="top" className="flex min-h-screen flex-col bg-gray-50 pb-20 md:pb-0">
        <Header
          activeSection={activeSection}
          user={user}
          onNavigate={handleNavigate}
          onOpenAuth={handleOpenAuth}
        />

        <main className="flex-1">
          {activeSection === 'home' && (
            <HomeSection
              user={user}
              recommendations={recommendations}
              onNavigate={handleNavigate}
              onSelectCategory={handleSelectCategory}
              onSearch={handleDashboardSearch}
            />
          )}

          {activeSection === 'explore' && (
            <ExploreSection
              recommendations={recommendations}
              activeCategory={exploreCategory}
              activeLocation={exploreLocation}
              query={exploreQuery}
              onCategoryChange={setExploreCategory}
              onLocationChange={setExploreLocation}
              onQueryChange={setExploreQuery}
            />
          )}

          {activeSection === 'add' && (
            <AddRecommendationSection
              onAddRecommendation={handleAddRecommendation}
              onViewExplore={() => {
                setExploreCategory('All');
                setExploreLocation('All');
                setExploreQuery('');
                handleNavigate('explore');
              }}
            />
          )}

          {activeSection === 'guides' && <GuidesSection />}

          {activeSection === 'profile' &&
            (user ? (
              <ProfileSection
                user={user}
                totalListings={recommendations.length}
                myRecommendations={myRecommendations}
                onNavigate={handleNavigate}
                onSignOut={handleSignOut}
              />
            ) : (
              <AuthSection
                mode={authMode}
                onModeChange={setAuthMode}
                onAuthenticate={handleAuthenticate}
              />
            ))}
        </main>

        <Footer />
        <BottomNav activeSection={activeSection} onNavigate={handleNavigate} />
      </div>
    </>
  );
}
