import React, { useEffect } from 'react';
import { X, Heart } from 'lucide-react';
import { type PolaroidPhoto } from '../data/polaroidPhotos';

export type { PolaroidPhoto };

interface PhotoLightboxProps {
  photo: PolaroidPhoto | null;
  onClose: () => void;
}

export const PhotoLightbox: React.FC<PhotoLightboxProps> = ({ photo, onClose }) => {
  useEffect(() => {
    if (!photo) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [photo, onClose]);

  if (!photo) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Photograph of ${photo.title}`}
      onClick={onClose}
      className="fixed inset-0 polaroid-lightbox-layer bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 transition-all duration-300 animate-fade-in"
    >
      {/* Lightbox Inner Card */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-xl w-full bg-[#FFFDF9] rounded-2xl p-3 sm:p-5 pb-5 sm:pb-6 shadow-2xl border-2 border-gold-400 text-center animate-fade-in"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close photo preview"
          className="absolute -top-3.5 -right-3.5 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-burgundy-900 border-2 border-gold-300 text-gold-200 hover:text-white flex items-center justify-center shadow-lg transition-transform hover:scale-110 cursor-pointer focus:outline-none focus:ring-2 focus:ring-gold-400"
        >
          <X className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
        </button>

        {/* Large Original Real Photograph - Zero Distortion, Full Picture */}
        <div className="relative aspect-[3/4] w-full max-h-[68vh] sm:max-h-[72vh] overflow-hidden rounded-xl border border-gold-200/80 bg-stone-100 shadow-inner flex items-center justify-center">
          <img
            src={photo.src}
            alt={photo.alt || photo.title}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Caption & Arabic Details */}
        <div className="mt-3.5 space-y-1">
          <div className="flex items-center justify-center gap-2">
            <Heart className="w-3.5 h-3.5 text-burgundy-700 fill-burgundy-700" />
            <h3 className="font-cinzel text-lg sm:text-xl font-bold text-burgundy-950">
              {photo.title}
            </h3>
            <Heart className="w-3.5 h-3.5 text-burgundy-700 fill-burgundy-700" />
          </div>

          {photo.arabic && (
            <p className="font-amiri text-base sm:text-lg text-gold-700 font-semibold leading-tight">
              {photo.arabic}
            </p>
          )}

          <p className="font-serif italic text-xs sm:text-sm text-stone-600 max-w-sm mx-auto">
            "{photo.subtitle}"
          </p>
        </div>
      </div>
    </div>
  );
};
