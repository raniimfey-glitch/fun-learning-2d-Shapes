import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SectionType } from './types';
import { ProgressProvider } from './context/ProgressContext';
import { Header } from './components/Header';
import { BottomNavigation } from './components/BottomNavigation';
import { HomeDashboard } from './components/HomeDashboard';
import { LearnSection } from './components/LearnSection';
import { GamesSection } from './components/GamesSection';
import { StickersSection } from './components/StickersSection';
import { CertificateSection } from './components/CertificateSection';
import { ApkGuideSection } from './components/ApkGuideSection';
import { RewardModal } from './components/RewardModal';

const AppContent: React.FC = () => {
  const [currentSection, setCurrentSection] = useState<SectionType>('home');

  const handleNavigate = (section: SectionType) => {
    setCurrentSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FFF8E7] text-[#1E293B] flex flex-col justify-between pb-24 selection:bg-yellow-300">
      {/* Top App Header */}
      <Header currentSection={currentSection} onNavigate={handleNavigate} />

      {/* Main Dynamic View Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto py-2">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSection}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {currentSection === 'home' && <HomeDashboard onNavigate={handleNavigate} />}
            {currentSection === 'learn' && <LearnSection />}
            {currentSection === 'games' && <GamesSection />}
            {currentSection === 'stickers' && <StickersSection />}
            {currentSection === 'certificate' && <CertificateSection />}
            {currentSection === 'apk_guide' && <ApkGuideSection />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Sticky Navigation */}
      <BottomNavigation currentSection={currentSection} onNavigate={handleNavigate} />

      {/* Reward Unlock Modal */}
      <RewardModal />
    </div>
  );
};

export default function App() {
  return (
    <ProgressProvider>
      <AppContent />
    </ProgressProvider>
  );
}
