import { useCallback, useMemo, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { SplashScreen } from './components/SplashScreen';
import { AddRecommendationSection } from './components/sections/AddRecommendationSection';
import { ExploreSection } from './components/sections/ExploreSection';
import { GuidesSection } from './components/sections/GuidesSection';
import { HomeSection } from './components/sections/HomeSection';
import { ProfileSection } from './components/sections/ProfileSection';
import { SAMPLE_RECOMMENDATIONS } from './data/repairs';
import type { AppSection } from './types/navigation';
import type { RepairCategory, RepairRecommendation } from './types/repair';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [activeSection, setActiveSection] = useState<AppSection>('home');
  const [recommendations, setRecommendations] = useState<RepairRecommendation[]>(
    SAMPLE_RECOMMENDATIONS
  );
  const [exploreCategory, setExploreCategory] = useState<RepairCategory>('All');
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

  const handleSelectCategory = (category: RepairCategory) => {
    setExploreCategory(category);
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
      <Header activeSection={activeSection} onNavigate={handleNavigate} />

      <main className="flex-1">
        {activeSection === 'home' && (
          <HomeSection
            recommendations={recommendations}
            onNavigate={handleNavigate}
            onSelectCategory={handleSelectCategory}
          />
        )}

        {activeSection === 'explore' && (
          <ExploreSection
            recommendations={recommendations}
            activeCategory={exploreCategory}
            onCategoryChange={setExploreCategory}
          />
        )}

        {activeSection === 'add' && (
          <AddRecommendationSection
            onAddRecommendation={handleAddRecommendation}
            onViewExplore={() => {
              setExploreCategory('All');
              handleNavigate('explore');
            }}
          />
        )}

        {activeSection === 'guides' && <GuidesSection />}

        {activeSection === 'profile' && (
          <ProfileSection
            totalListings={recommendations.length}
            myRecommendations={myRecommendations}
            onNavigate={handleNavigate}
          />
        )}
      </main>

        <Footer />
        <BottomNav activeSection={activeSection} onNavigate={handleNavigate} />
      </div>
    </>
  );
}
