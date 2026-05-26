import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import PainCards from './components/PainCards';
import WorksheetPreview from './components/WorksheetPreview';
import EmotionalSection from './components/EmotionalSection';
import CtaSection from './components/CtaSection';
import InteractiveWorkspace from './components/InteractiveWorkspace';
import Footer from './components/Footer';

export default function App() {
  const [activeArchetype, setActiveArchetype] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Check state on load
  useEffect(() => {
    // Check if user already finished trauma diagnostic before
    const cachedArchetype = localStorage.getItem('luka_detected_archetype');
    if (cachedArchetype) {
      setActiveArchetype(cachedArchetype);
    }

    // Trigger visual fade-in delay
    setTimeout(() => setIsLoaded(true), 100);
  }, []);

  const handleArchetypeSelected = (archetypeId: string) => {
    setActiveArchetype(archetypeId);
    localStorage.setItem('luka_detected_archetype', archetypeId);
  };

  const handleScrollToPreview = () => {
    document.getElementById('worksheet-inside')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleScrollToWorkspace = () => {
    document.getElementById('interactive-workspace')?.scrollIntoView({ behavior: 'smooth' });
  };

  if (!isLoaded) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#020203]">
        <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 p-[1.5px] animate-pulse">
          <div className="flex h-full w-full items-center justify-center rounded-[15px] bg-[#020203]">
            <span className="h-2 w-2 rounded-full bg-indigo-400"></span>
          </div>
        </div>
        <p className="mt-4 text-xs font-mono text-neutral-500 uppercase tracking-widest animate-pulse">
          Mempersiapkan Ruang Refleksi...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020203] text-neutral-200 overflow-x-hidden selection:bg-purple-900/35 selection:text-white">
      {/* Dynamic Background Grid Pattern overlaying body */}
      <div className="fixed inset-0 -z-50 bg-grid-pattern opacity-[0.12] pointer-events-none"></div>

      {/* Global Interactive Header */}
      <Header 
        onScrollToCTA={handleScrollToPreview} 
        onOpenWorkspace={handleScrollToWorkspace} 
      />

      {/* Main layout contents */}
      <main className="relative">
        
        {/* Section 1 - Hero and Diagnostic Core */}
        <HeroSection 
          onScrollToCTA={handleScrollToPreview} 
          onOpenWorkspace={handleScrollToWorkspace}
          onSelectArchetype={handleArchetypeSelected}
        />

        {/* Section 2 - Relatable Pain Cards Grid */}
        <PainCards />

        {/* Section 3 - Inside previews and pillar indicators */}
        <WorksheetPreview />

        {/* Section 4 - Cinematic quote center page */}
        <EmotionalSection />

        {/* Section 5 - CTA subscription sheet */}
        <CtaSection 
          onScrollToWorkspace={handleScrollToWorkspace}
        />

        {/* Digital Worksheet Application Playground */}
        <InteractiveWorkspace 
          activeArchetype={activeArchetype}
        />

      </main>

      {/* Footer system */}
      <Footer />
    </div>
  );
}
