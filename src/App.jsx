import React from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { HowItWorksSection } from './components/sections/HowItWorksSection';
import { InteractiveDemo } from './components/sections/InteractiveDemo';
import { WaitwiseJourney } from './components/sections/WaitwiseJourney';
import { FinalCTA } from './components/sections/FinalCTA';
import { useQueueSim } from './hooks/useQueueSim';

export function App() {
  const queueSim = useQueueSim('clinic');

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Sticky Header */}
      <Navbar onOpenDemo={() => scrollToSection('live-demo')} />

      {/* Main Content Area */}
      <main className="flex-grow">
        {/* 1. Hero */}
        <HeroSection onScrollToDemo={() => scrollToSection('live-demo')} />

        {/* 2. The Problem Statement */}
        <HowItWorksSection />

        {/* 3. Interactive Product Demo */}
        <InteractiveDemo queueSim={queueSim} />

        {/* 3. Waitwise Journey */}
        <WaitwiseJourney />

        {/* 4. Final CTA */}
        <FinalCTA onScrollToDemo={() => scrollToSection('live-demo')} />
      </main>

      {/* 5. Footer */}
      <Footer />
    </div>
  );
}

export default App;
