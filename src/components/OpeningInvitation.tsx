import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { weddingData } from '../data/weddingData';
import { BismillahCalligraphy, GoldDivider, CornerFlourish, WaxSealBadge } from './IslamicOrnament';
import { MailOpen, Sparkles, Heart } from 'lucide-react';

interface OpeningInvitationProps {
  onOpen: () => void;
}

export const OpeningInvitation: React.FC<OpeningInvitationProps> = ({ onOpen }) => {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpenInvitation = () => {
    setIsOpening(true);

    try {
      confetti({
        particleCount: 70,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#D4AF37', '#871627', '#F5E6B3', '#C5A059', '#FFFFFF'],
      });
    } catch {
      // Graceful fallback
    }

    setTimeout(() => {
      onOpen();
    }, 850);
  };

  return (
    <>
      <div
        className={`fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 transition-all duration-1000 overflow-hidden ${
          isOpening ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
        }`}
        style={{
          background: `radial-gradient(circle at 50% 35%, #7D1525 0%, #520914 60%, #32040B 100%)`,
        }}
      >
        {/* Cinematic Couple Walking Ambient Background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <img
            src="/images/polaroids/couple-walking.jpg"
            alt="Faizal and Fathima Walking"
            className="w-full h-full object-cover object-[center_18%] opacity-40 scale-100 animate-ken-burns transition-opacity duration-1000"
          />
          <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#45070E]/40 to-[#240307]/85" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#32040B]/40 via-transparent to-[#240307]/75" />
        </div>

        {/* Floating Stardust Sparkles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-[2]">
          <div className="absolute top-[20%] left-[10%] w-2 h-2 rounded-full bg-gold-300 shadow-[0_0_12px_#D4AF37] animate-stardust-1" />
          <div className="absolute top-[35%] right-[12%] w-2.5 h-2.5 rounded-full bg-gold-200 shadow-[0_0_14px_#D4AF37] animate-stardust-2" />
          <div className="absolute top-[70%] left-[15%] w-1.5 h-1.5 rounded-full bg-gold-400 shadow-[0_0_10px_#D4AF37] animate-stardust-3" />
        </div>

        {/* Decorative Corner Flourishes */}
        <CornerFlourish position="top-left" className="absolute top-2 left-2 w-14 h-14 sm:w-24 sm:h-24 text-gold-300/80 pointer-events-none z-10" />
        <CornerFlourish position="top-right" className="absolute top-2 right-2 w-14 h-14 sm:w-24 sm:h-24 text-gold-300/80 pointer-events-none z-10" />
        <CornerFlourish position="bottom-left" className="absolute bottom-2 left-2 w-14 h-14 sm:w-24 sm:h-24 text-gold-300/80 pointer-events-none z-10" />
        <CornerFlourish position="bottom-right" className="absolute bottom-2 right-2 w-14 h-14 sm:w-24 sm:h-24 text-gold-300/80 pointer-events-none z-10" />

        {/* Main Luxury Envelope Card - Solid High-Contrast Paper for 100% Letter Legibility */}
        <div
          className={`relative z-10 polaroid-content-layer w-full max-w-sm sm:max-w-lg mx-auto rounded-3xl bg-gradient-to-b from-[#FFFDF9] via-[#FAF6ED] to-[#F5ECE0] p-4 sm:p-9 shadow-[0_20px_50px_rgba(20,2,5,0.6)] border-2 sm:border-4 border-gold-400 text-center transition-transform duration-700 ${
            isOpening ? '-translate-y-8 scale-95 opacity-80' : 'translate-y-0 scale-100'
          }`}
        >
          {/* Ornate inner border */}
          <div className="absolute inset-2 sm:inset-3 border border-gold-400/50 rounded-2xl pointer-events-none" />
          <div className="absolute inset-3 sm:inset-4 border border-dashed border-gold-500/25 rounded-xl pointer-events-none" />

          {/* Bismillah Calligraphy */}
          <div className="mb-2 sm:mb-3">
            <BismillahCalligraphy className="h-10 sm:h-16 w-auto text-gold-600 drop-shadow-sm" />
            <p className="text-[10px] sm:text-xs font-amiri text-gold-950 font-semibold italic mt-0.5 tracking-wide">
              {weddingData.invitationWording.bismillahTranslation}
            </p>
          </div>

          {/* Quranic Verse */}
          <div className="bg-gold-50/95 border-y border-gold-300/80 py-1.5 sm:py-2 px-2.5 sm:px-3 my-2 rounded-lg shadow-xs">
            <p className="font-amiri text-burgundy-950 text-xs sm:text-base leading-relaxed font-semibold">
              {weddingData.invitationWording.quranicVerse}
            </p>
            <p className="text-[10px] sm:text-xs font-serif text-stone-800 font-medium mt-0.5 italic max-w-xs sm:max-w-sm mx-auto">
              "{weddingData.invitationWording.quranicVerseTranslation}"
            </p>
            <span className="text-[9px] sm:text-[10px] text-gold-900 font-cinzel font-bold tracking-widest block mt-0.5">
              — {weddingData.invitationWording.quranicVerseReference} —
            </span>
          </div>

          {/* Invitation Text */}
          <p className="text-[10px] sm:text-xs font-cinzel tracking-[0.2em] text-burgundy-950 uppercase mt-2 font-bold">
            {weddingData.invitationWording.openingLine}
          </p>

          {/* Groom Name First, Bride Name Second */}
          <div className="my-1.5 sm:my-3">
            <h1 className="font-cinzel text-2xl sm:text-4xl font-extrabold text-burgundy-950 tracking-wider">
              {weddingData.couple.groom.name}
            </h1>

            <div className="flex items-center justify-center gap-2 my-0.5">
              <span className="h-[1.5px] w-6 sm:w-12 bg-gold-400" />
              <Heart className="w-3 h-3 text-burgundy-600 fill-burgundy-600" />
              <span className="font-script text-2xl sm:text-3xl text-gold-600 -mt-1 font-bold">&</span>
              <Heart className="w-3 h-3 text-burgundy-600 fill-burgundy-600" />
              <span className="h-[1.5px] w-6 sm:w-12 bg-gold-400" />
            </div>

            <h2 className="font-cinzel text-2xl sm:text-4xl font-extrabold text-burgundy-950 tracking-wider">
              {weddingData.couple.bride.name}
            </h2>
          </div>

          <GoldDivider className="my-1.5 sm:my-2" />

          {/* Auspicious Wedding Date in Cormorant Garamond with Animated Gold Shimmer */}
          <div className="inline-flex flex-col items-center justify-center py-2 px-5 sm:px-7 bg-burgundy-950/90 text-gold-100 rounded-full border border-gold-400 animate-date-badge mb-3 sm:mb-4 shadow-md">
            <p className="font-bold font-cormorant tracking-[0.12em] text-sm sm:text-base animate-date-gleam uppercase">
              {weddingData.weddingDate.displayDate}
            </p>
            <p className="text-gold-300 font-amiri text-xs font-semibold mt-0.5">
              {weddingData.weddingDate.hijriDate}
            </p>
          </div>

          {/* Wax Seal & Open Button */}
          <div className="flex flex-col items-center justify-center gap-2">
            <WaxSealBadge
              monogram={weddingData.couple.monogram}
              onClick={handleOpenInvitation}
              className="w-16 h-16 sm:w-22 sm:h-22 hover:scale-105 transition-transform"
            />

            <button
              onClick={handleOpenInvitation}
              id="open-invitation-btn"
              className="group relative inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-2.5 sm:py-3 bg-gradient-to-r from-burgundy-900 via-burgundy-800 to-burgundy-900 hover:from-burgundy-800 hover:to-burgundy-950 text-gold-200 font-cinzel font-semibold text-xs sm:text-sm tracking-widest rounded-full border border-gold-400 shadow-gold-md hover:shadow-gold-lg transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-gold-300 animate-spin-slow" />
              <span>OPEN INVITATION</span>
              <MailOpen className="w-3.5 h-3.5 text-gold-300 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
