import React, { useState } from 'react';
import { MotionBackgroundCompositor } from './components/MotionBackgroundCompositor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MemoryVaultSection } from './components/MemoryVaultSection';
import { DigitalLegacySection } from './components/DigitalLegacySection';
import { ChatbotSection } from './components/ChatbotSection';
import { PersonalAgentSection } from './components/PersonalAgentSection';
import { NeuroscienceLabSection } from './components/NeuroscienceLabSection';
import { GeneticsLabSection } from './components/GeneticsLabSection';
import { RelativitySpacetimeSection } from './components/RelativitySpacetimeSection';
import { Studio4DSection } from './components/Studio4DSection';
import { AccessibilityCenterSection } from './components/AccessibilityCenterSection';
import { ResearchLibrarySection } from './components/ResearchLibrarySection';
import { AuthModal } from './components/AuthModal';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen relative flex flex-col font-sans bg-[#fbfbf9] text-[#0f172a]">
      {/* 4D/5D Motion Background & Video Compositor Layer */}
      <MotionBackgroundCompositor initialMode="cosmos_crystal" showControls={true} />

      {/* Sticky Header Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        onOpenAuthModal={() => setAuthModalOpen(true)}
      />

      {/* Main Content Router */}
      <main className="relative z-10 flex-1">
        {activeTab === 'home' && (
          <>
            <HeroSection
              onExploreVault={() => handleTabChange('vault')}
              onReadDocs={() => handleTabChange('research')}
              onOpenAuth={() => setAuthModalOpen(true)}
            />
            <MemoryVaultSection />
            <RelativitySpacetimeSection />
            <NeuroscienceLabSection />
            <AccessibilityCenterSection />
          </>
        )}

        {activeTab === 'vault' && <MemoryVaultSection />}
        {activeTab === 'legacy' && <DigitalLegacySection />}
        {activeTab === 'chat' && <ChatbotSection />}
        {activeTab === 'agent' && <PersonalAgentSection />}
        {activeTab === 'neuroscience' && <NeuroscienceLabSection />}
        {activeTab === 'genetics' && <GeneticsLabSection />}
        {activeTab === 'physics' && <RelativitySpacetimeSection />}
        {activeTab === 'studio4d' && <Studio4DSection />}
        {activeTab === 'accessibility' && <AccessibilityCenterSection />}
        {activeTab === 'research' && <ResearchLibrarySection />}
      </main>

      {/* Master Editorial Footer */}
      <Footer onNavigate={handleTabChange} />

      {/* Auth & API Provisioning Modal */}
      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </div>
  );
};

export default App;
