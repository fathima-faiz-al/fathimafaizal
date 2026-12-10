import React, { useState } from 'react';
import { OpeningInvitation } from './components/OpeningInvitation';
import { Navbar } from './components/Navbar';
import { WeddingHero } from './components/WeddingHero';
import { Countdown } from './components/Countdown';
import { EventDetails } from './components/EventDetails';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { AudioPlayer } from './components/AudioPlayer';
import { PetalCanvas } from './components/PetalCanvas';
import { Sparkles } from 'lucide-react';

export const App: React.FC = () => {
  const [hasOpenedInvitation, setHasOpenedInvitation] = useState(false);
  const [enablePetals, setEnablePetals] = useState(true);

  return (
    <div className="relative min-h-screen bg-ivory-50 text-stone-800 font-sans selection:bg-burgundy-900 selection:text-gold-200">
      {/* SECTION 1: Full-screen Opening Experience */}
      {!hasOpenedInvitation && (
        <OpeningInvitation onOpen={() => setHasOpenedInvitation(true)} />
      )}

      {/* Floating Rose Petal Particle Simulation */}
      <PetalCanvas active={enablePetals} />

      {/* Top Sticky Navigation */}
      <Navbar />

      {/* Main Website Content Sections */}
      <main id="main-content">
        {/* SECTION 2: Wedding Hero */}
        <WeddingHero />

        {/* SECTION 3: Live Wedding Countdown */}
        <Countdown />

        {/* SECTION 4: Auspicious Nikah Ceremony Details */}
        <EventDetails />

        {/* SECTION 5: Google Maps Location & Directions */}
        <LocationSection />
      </main>

      {/* SECTION 6: Islamic Dua & Footer */}
      <Footer />

      {/* Floating Ambient Soundtrack Player */}
      <AudioPlayer autoPlayTrigger={hasOpenedInvitation} />

      {/* Ambient Petal Toggle Button (Fixed bottom left) */}
      <button
        onClick={() => setEnablePetals(!enablePetals)}
        aria-label="Toggle falling flower petals"
        className="fixed bottom-5 left-5 z-40 p-2.5 rounded-full bg-burgundy-950/80 backdrop-blur-md border border-gold-400/40 text-gold-300 hover:text-gold-100 shadow-gold-sm transition-all hover:scale-105 cursor-pointer hidden sm:flex items-center gap-1.5 text-xs font-cinzel"
      >
        <Sparkles className="w-3.5 h-3.5 text-gold-400" />
        <span>{enablePetals ? 'Petals On' : 'Petals Off'}</span>
      </button>
    </div>
  );
};

export default App;
