import React, { useState } from 'react';
import { weddingData } from '../data/weddingData';
import { GoldDivider, CornerFlourish } from './IslamicOrnament';
import { PolaroidBackground, type PolaroidPhoto } from './PolaroidBackground';
import { PhotoLightbox } from './PhotoLightbox';
import { Heart, ArrowUp, Share2, Navigation, ExternalLink } from 'lucide-react';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  const [activePhoto, setActivePhoto] = useState<PolaroidPhoto | null>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: weddingData.meta.title,
          text: weddingData.meta.description,
          url: window.location.href,
        });
      } catch (e) {
        console.warn('Share dismissed:', e);
      }
    } else {
      try {
        await navigator.clipboard.writeText(window.location.href);
        alert('Wedding invitation link copied to clipboard!');
      } catch (err) {
        console.warn('Clipboard write failed:', err);
      }
    }
  };

  return (
    <>
      <footer className="relative bg-gradient-to-b from-burgundy-900 via-burgundy-950 to-burgundy-900 text-white pt-14 pb-10 px-3 sm:px-6 lg:px-8 overflow-hidden text-center border-t-2 border-gold-400">
        <div className="absolute inset-0 bg-arabesque-pattern opacity-10 pointer-events-none" />

        <CornerFlourish position="top-left" className="absolute top-3 left-3 w-16 h-16 text-gold-400/50 pointer-events-none" />
        <CornerFlourish position="top-right" className="absolute top-3 right-3 w-16 h-16 text-gold-400/50 pointer-events-none" />

        {/* Hanging Polaroids for Footer Section */}
        <PolaroidBackground section="footer" onSelectPhoto={(p) => setActivePhoto(p)} />

        <div className="relative z-10 max-w-3xl mx-auto space-y-5">
          {/* Monogram Crest */}
          <div className="w-14 h-14 rounded-full bg-burgundy-900 border-2 border-gold-400 flex items-center justify-center mx-auto shadow-gold-sm">
            <span className="font-cinzel text-gold-200 font-bold text-base tracking-wider">
              {weddingData.couple.monogram}
            </span>
          </div>

          {/* Closing Islamic Dua in Arabic */}
          <div className="space-y-1.5">
            <p className="font-amiri text-xl sm:text-2xl text-gold-300 font-bold">
              {weddingData.invitationWording.closingDua}
            </p>
            <p className="font-serif italic text-xs sm:text-sm text-stone-300 max-w-lg mx-auto">
              "{weddingData.invitationWording.closingDuaTranslation}"
            </p>
          </div>

          <GoldDivider className="my-4" />

          {/* Thank You & Names: Groom First, Bride Second */}
          <div className="space-y-1.5">
            <p className="text-[10px] sm:text-xs font-cinzel uppercase tracking-[0.22em] text-gold-300 font-semibold">
              With Gratitude & Prayers
            </p>
            <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-gold-100">
              {weddingData.couple.groom.name} & {weddingData.couple.bride.name}
            </h3>
            <p className="font-serif italic text-xs sm:text-sm text-stone-300">
              {weddingData.invitationWording.familyGreeting}
            </p>
            <p className="text-xs text-gold-300 font-serif pt-1">
              {weddingData.venue.name}, {weddingData.venue.city}
            </p>
          </div>

          {/* Action Buttons: Direct Google Maps Location + Share + Back to Top */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5">
            {/* Direct Map Button */}
            <a
              href={weddingData.venue.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gold-gradient text-burgundy-950 font-cinzel text-xs font-bold tracking-wider hover:opacity-95 transition-all cursor-pointer shadow-gold-sm"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>Google Maps Location</span>
              <ExternalLink className="w-3 h-3" />
            </a>

            <button
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-burgundy-900 hover:bg-burgundy-800 text-gold-200 border border-gold-400/50 font-cinzel text-xs tracking-wider transition-all cursor-pointer shadow-sm"
            >
              <Share2 className="w-3.5 h-3.5 text-gold-400" />
              <span>Share Invitation</span>
            </button>

            <button
              onClick={scrollToTop}
              aria-label="Back to Top"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-burgundy-900 hover:bg-burgundy-800 text-stone-300 font-cinzel text-xs tracking-wider border border-gold-400/30 transition-all cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Top</span>
            </button>
          </div>

          {/* Bottom Credits */}
          <div className="pt-6 border-t border-gold-500/20 text-[11px] text-stone-400 font-serif flex flex-col sm:flex-row items-center justify-between gap-1.5">
            <p>
              © {CURRENT_YEAR} {weddingData.couple.groom.name} & {weddingData.couple.bride.name} Nikah Ceremony.
            </p>
            <p className="flex items-center gap-1">
              Created with barakah for the family <Heart className="w-3 h-3 text-red-400 fill-red-400" />
            </p>
          </div>
        </div>
      </footer>

      {/* Lightbox for Footer Polaroid */}
      <PhotoLightbox photo={activePhoto} onClose={() => setActivePhoto(null)} />
    </>
  );
};
