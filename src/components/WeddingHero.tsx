import React from 'react';
import { weddingData } from '../data/weddingData';
import { BismillahCalligraphy, GoldDivider, CornerFlourish } from './IslamicOrnament';
import { Calendar, Sparkles, ChevronDown } from 'lucide-react';

export const WeddingHero: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center pt-20 pb-16 px-3 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FAF6F0] via-[#FDFBF7] to-[#FAF5ED] overflow-hidden text-center"
    >
      {/* =========================================================================
          1. CINEMATIC COUPLE WALKING BACKGROUND WITH KEN BURNS & NOOR LIGHT SWEEP
          ========================================================================= */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Living Cinematic Couple Walking Photo with Smooth Ambient Pan/Zoom */}
        <img
          src="/images/polaroids/couple-walking.jpg"
          alt="Faizal & Fathima Walking Together"
          className="w-full h-full object-cover object-[center_18%] opacity-55 sm:opacity-60 scale-100 animate-ken-burns transition-opacity duration-1000"
        />

        {/* Luminous Golden Noor Light Sweep Ray */}
        <div className="absolute -inset-full bg-gradient-to-r from-transparent via-gold-300/20 to-transparent blur-3xl animate-noor-sweep pointer-events-none" />

        {/* Soft Luxury Vignette & Contrast Balancer for Text Legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF6F0]/70 via-[#FDFBF7]/40 to-[#FAF5ED]/80" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#FAF6F0]/30 to-[#FAF5ED]/65" />
        <div className="absolute inset-0 bg-cream-pattern opacity-15" />
      </div>

      {/* =========================================================================
          2. CREATIVE FLOATING STARDUST / NOOR PARTICLES LAYER
          ========================================================================= */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-[3]">
        {/* Glowing stardust points floating softly around the couple walking */}
        <div className="absolute top-[18%] left-[8%] sm:left-[14%] w-2 h-2 rounded-full bg-gold-300 shadow-[0_0_12px_#D4AF37] animate-stardust-1" />
        <div className="absolute top-[32%] right-[7%] sm:right-[15%] w-2.5 h-2.5 rounded-full bg-gold-200 shadow-[0_0_14px_#D4AF37] animate-stardust-2" />
        <div className="absolute top-[58%] left-[6%] sm:left-[12%] w-1.5 h-1.5 rounded-full bg-gold-400 shadow-[0_0_10px_#D4AF37] animate-stardust-3" />
        <div className="absolute top-[72%] right-[9%] sm:right-[16%] w-2 h-2 rounded-full bg-gold-300 shadow-[0_0_12px_#D4AF37] animate-stardust-4" />
        <div className="absolute top-[42%] left-[4%] sm:left-[9%] w-3 h-3 rounded-full bg-gold-200/90 shadow-[0_0_16px_#D4AF37] animate-stardust-5" />
        <div className="hidden lg:block absolute top-[25%] right-[22%] w-2 h-2 rounded-full bg-gold-300/80 shadow-[0_0_10px_#D4AF37] animate-stardust-1" />
        <div className="hidden lg:block absolute top-[68%] left-[20%] w-2.5 h-2.5 rounded-full bg-gold-200/80 shadow-[0_0_12px_#D4AF37] animate-stardust-3" />
      </div>

      {/* Corner Flourishes */}
      <CornerFlourish position="top-left" className="absolute top-16 left-3 w-16 h-16 sm:w-24 sm:h-24 text-gold-500/50 pointer-events-none z-10" />
      <CornerFlourish position="top-right" className="absolute top-16 right-3 w-16 h-16 sm:w-24 sm:h-24 text-gold-500/50 pointer-events-none z-10" />

      {/* =========================================================================
          3. LUXURY FLOATING INVITATION CARD CONTAINER WITH GOLD BORDER GLOW
          ========================================================================= */}
      <div className="relative z-10 w-full max-w-xl sm:max-w-2xl mx-auto py-6 sm:py-9 px-4 sm:px-9 rounded-3xl bg-white/94 sm:bg-white/96 backdrop-blur-md border-2 animate-gold-border animate-float-card transition-all">
        {/* Ornate inner border */}
        <div className="absolute inset-2 sm:inset-3 border border-gold-400/40 rounded-2xl pointer-events-none" />
        <div className="absolute inset-3 sm:inset-4 border border-dashed border-gold-500/25 rounded-xl pointer-events-none" />

        {/* Bismillah Calligraphy with Animated Divine Aura Glow */}
        <div className="mb-3 animate-bismillah-glow">
          <BismillahCalligraphy className="h-11 sm:h-16 w-auto text-gold-600 drop-shadow-sm" />
          <p className="text-[11px] sm:text-xs font-amiri text-gold-950 font-semibold italic mt-0.5 tracking-wider">
            {weddingData.invitationWording.bismillahTranslation}
          </p>
        </div>

        {/* Quranic Verse Callout */}
        <div className="max-w-lg mx-auto my-3 px-3 py-2 bg-gold-50/95 border-y border-gold-300/80 rounded-xl shadow-xs">
          <p className="font-amiri text-burgundy-950 text-sm sm:text-base leading-relaxed font-semibold">
            {weddingData.invitationWording.quranicVerse}
          </p>
          <p className="text-[10px] sm:text-xs font-serif text-stone-800 font-medium mt-0.5 italic">
            "{weddingData.invitationWording.quranicVerseTranslation}"
          </p>
          <span className="text-[9px] sm:text-[10px] font-cinzel text-gold-900 font-bold tracking-widest block mt-0.5">
            — {weddingData.invitationWording.quranicVerseReference} —
          </span>
        </div>

        {/* Family Announcement */}
        <p className="font-cinzel text-[10px] sm:text-xs uppercase tracking-[0.22em] text-burgundy-950 mt-3 mb-1 font-bold">
          {weddingData.invitationWording.openingLine}
        </p>
        <p className="font-serif italic text-xs sm:text-sm text-stone-700 max-w-md mx-auto mb-3 font-medium">
          {weddingData.invitationWording.hostAnnouncement}
        </p>

        {/* =========================================================================
            4. ROYAL TYPOGRAPHY WITH LIQUID GOLD SHIMMER ANIMATION
            ========================================================================= */}
        <div className="my-2 sm:my-4">
          {/* Groom: Faizal */}
          <div className="space-y-0.5">
            <span className="text-[10px] font-cinzel uppercase tracking-widest text-gold-800 font-medium">The Groom</span>
            <h1 className="font-cinzel text-3xl sm:text-5xl lg:text-6xl font-bold tracking-wider animate-gold-shine drop-shadow-sm">
              {weddingData.couple.groom.name}
            </h1>
            <p className="font-amiri text-lg sm:text-2xl text-gold-700">
              {weddingData.couple.groom.arabicName}
            </p>
          </div>

          {/* Intertwined Ampersand with Heartbeat Pulse Animation */}
          <div className="flex items-center justify-center gap-3 my-0.5">
            <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent to-gold-400" />
            <span className="font-script text-3xl sm:text-4xl text-gold-600 font-normal animate-ampersand-pulse">
              &
            </span>
            <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-l from-transparent to-gold-400" />
          </div>

          {/* Bride: Fathima */}
          <div className="space-y-0.5">
            <span className="text-[10px] font-cinzel uppercase tracking-widest text-gold-800 font-medium">The Bride</span>
            <h2 className="font-cinzel text-3xl sm:text-5xl lg:text-6xl font-bold tracking-wider animate-gold-shine drop-shadow-sm">
              {weddingData.couple.bride.name}
            </h2>
            <p className="font-amiri text-lg sm:text-2xl text-gold-700">
              {weddingData.couple.bride.arabicName}
            </p>
          </div>
        </div>

        <GoldDivider className="my-3" />

        {/* Auspicious Wedding Date Banner in Cormorant Garamond with Animated Gold Glow & Shimmer */}
        <div className="my-4 inline-flex flex-col items-center justify-center py-2.5 px-6 sm:px-9 bg-gradient-to-r from-burgundy-950 via-burgundy-900 to-burgundy-950 text-gold-100 rounded-full border-2 border-gold-400 animate-date-badge shadow-lg">
          <div className="flex items-center gap-2 sm:gap-2.5">
            <Calendar className="w-4 h-4 text-gold-300 animate-pulse" />
            <span className="font-cormorant text-base sm:text-xl font-bold tracking-[0.14em] animate-date-gleam uppercase drop-shadow-sm">
              {weddingData.weddingDate.displayDate}
            </span>
          </div>
          <div className="text-xs sm:text-sm font-amiri text-gold-300/90 mt-0.5 tracking-wider font-semibold">
            {weddingData.weddingDate.hijriDate}
          </div>
        </div>

        {/* Direct Action Button */}
        <div className="flex items-center justify-center mt-2 mb-1">
          {/* Scroll to Nikah Ceremony Details */}
          <a
            href="#events"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-gradient-to-r from-burgundy-900 via-burgundy-800 to-burgundy-900 hover:from-burgundy-850 hover:to-burgundy-950 text-gold-100 font-cinzel font-bold text-xs sm:text-sm tracking-widest rounded-full shadow-lg border border-gold-400 transition-all transform hover:-translate-y-0.5 cursor-pointer text-center"
          >
            <Sparkles className="w-4 h-4 text-gold-300" />
            <span>VIEW NIKAH DETAILS</span>
          </a>
        </div>
      </div>

      {/* Down Scroll Indicator */}
      <a
        href="#countdown"
        aria-label="Scroll to Countdown Section"
        className="relative mt-4 xl:absolute xl:bottom-3 xl:left-1/2 xl:transform xl:-translate-x-1/2 text-stone-500 hover:text-burgundy-900 flex flex-col items-center gap-0.5 transition-colors cursor-pointer z-20"
      >
        <span className="text-[9px] font-cinzel uppercase tracking-widest">Scroll</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </a>
    </section>
  );
};
