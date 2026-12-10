import React, { useState } from 'react';
import { useCountdown } from '../hooks/useCountdown';
import { weddingData } from '../data/weddingData';
import { GoldDivider } from './IslamicOrnament';
import { PolaroidBackground, type PolaroidPhoto } from './PolaroidBackground';
import { PhotoLightbox } from './PhotoLightbox';
import { Clock, CalendarHeart } from 'lucide-react';

export const Countdown: React.FC = () => {
  const { days, hours, minutes, seconds, isComplete } = useCountdown(weddingData.weddingDate.targetIso);
  const [activePhoto, setActivePhoto] = useState<PolaroidPhoto | null>(null);

  const timeUnits = [
    { label: 'Days', value: days, arabic: 'يَوْم' },
    { label: 'Hours', value: hours, arabic: 'سَاعَة' },
    { label: 'Minutes', value: minutes, arabic: 'دَقِيقَة' },
    { label: 'Seconds', value: seconds, arabic: 'ثَانِيَة' },
  ];

  return (
    <>
      <section
      id="countdown"
      className="relative py-12 sm:py-16 px-3 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FAF5ED] via-[#FAF6F0] to-[#FAF5ED] text-stone-800 overflow-hidden"
    >
      {/* Cinematic Couple Walking Subtle Ambient Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <img
          src="/images/polaroids/couple-walking.jpg"
          alt="Faizal and Fathima Walking"
          className="w-full h-full object-cover object-[center_20%] opacity-22 scale-100 animate-ken-burns transition-opacity duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF5ED]/85 via-[#FAF6F0]/70 to-[#FAF5ED]/85" />
        <div className="absolute inset-0 bg-cream-pattern opacity-20" />
      </div>

      {/* Floating Stardust Sparkles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-[2]">
        <div className="absolute top-[25%] left-[8%] w-2 h-2 rounded-full bg-gold-300 shadow-[0_0_12px_#D4AF37] animate-stardust-2" />
        <div className="absolute top-[65%] right-[10%] w-2.5 h-2.5 rounded-full bg-gold-200 shadow-[0_0_14px_#D4AF37] animate-stardust-4" />
      </div>

      {/* Hanging Polaroids for Countdown Section */}
      <PolaroidBackground section="countdown" onSelectPhoto={(p) => setActivePhoto(p)} />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
          {/* Section Heading */}
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gold-100 border border-gold-300 text-burgundy-900 mb-3">
            <Clock className="w-3.5 h-3.5 text-gold-700 animate-spin-slow" />
            <span className="text-[11px] font-cinzel font-semibold tracking-wider uppercase">
              Auspicious Moments Countdown
            </span>
          </div>

          <h2 className="font-cinzel text-2xl sm:text-4xl font-bold text-burgundy-950">
            Until The Blessed Nikah
          </h2>
          <p className="font-amiri text-base sm:text-xl text-gold-800 mt-0.5">
            بِانْتِظَارِ اليَوْمِ المَيْمُون
          </p>

          <GoldDivider className="my-3 sm:my-4" />

          {/* Countdown Grid or Wedding Day Message */}
          {isComplete ? (
            <div className="my-6 p-6 sm:p-8 rounded-3xl bg-white border-2 border-gold-400 shadow-xl max-w-xl mx-auto">
              <CalendarHeart className="w-10 h-10 text-gold-600 mx-auto mb-2 animate-bounce" />
              <h3 className="font-cinzel text-xl sm:text-2xl font-bold text-burgundy-950">
                Today is The Blessed Nikah Day!
              </h3>
              <p className="font-amiri text-lg text-gold-700 mt-1">
                بَارَكَ اللَّهُ لَهُمَا وَبَارَكَ عَلَيْهِمَا وَجَمَعَ بَيْنَهُمَا فِي خَيْرٍ
              </p>
              <p className="font-serif italic text-xs sm:text-sm text-stone-600 mt-2">
                May Allah shower this union with everlasting barakah, mutual respect, and tranquility.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-2 sm:gap-5 max-w-2xl mx-auto my-5 sm:my-7">
              {timeUnits.map((unit) => (
                <div
                  key={unit.label}
                  className="group relative rounded-2xl bg-white p-3 sm:p-5 border-2 border-gold-300 shadow-md hover:border-gold-500 transition-all transform hover:-translate-y-1"
                >
                  {/* Gold corner accents */}
                  <span className="absolute top-1 left-1 w-1.5 h-1.5 border-t border-l border-gold-400" />
                  <span className="absolute top-1 right-1 w-1.5 h-1.5 border-t border-r border-gold-400" />
                  <span className="absolute bottom-1 left-1 w-1.5 h-1.5 border-b border-l border-gold-400" />
                  <span className="absolute bottom-1 right-1 w-1.5 h-1.5 border-b border-r border-gold-400" />

                  {/* Number */}
                  <div className="font-cinzel text-2xl sm:text-4xl lg:text-5xl font-bold text-burgundy-950 tabular-nums">
                    {unit.value < 10 ? `0${unit.value}` : unit.value}
                  </div>

                  {/* English Label */}
                  <div className="font-cinzel text-[10px] sm:text-xs uppercase tracking-wider text-gold-800 mt-0.5 font-bold">
                    {unit.label}
                  </div>

                  {/* Arabic Label */}
                  <div className="font-amiri text-[10px] sm:text-xs text-stone-500 hidden sm:block">
                    {unit.arabic}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Wedding Date Reminder */}
          <p className="text-xs font-serif text-stone-600 tracking-wide mt-4">
            Solemnized on <span className="text-burgundy-900 font-semibold font-cinzel">{weddingData.weddingDate.displayDate}</span> Insha'Allah.
          </p>
        </div>
      </section>

      {/* Lightbox for Countdown Polaroid */}
      <PhotoLightbox photo={activePhoto} onClose={() => setActivePhoto(null)} />
    </>
  );
};
