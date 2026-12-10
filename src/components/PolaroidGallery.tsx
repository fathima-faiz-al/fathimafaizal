import React from 'react';
import { REAL_WEDDING_PHOTOS, type PolaroidPhoto } from '../data/polaroidPhotos';
import { ZoomIn, Sparkles } from 'lucide-react';

export { REAL_WEDDING_PHOTOS };

interface PolaroidGalleryProps {
  onSelectPhoto: (photo: PolaroidPhoto) => void;
  className?: string;
}

export const PolaroidGallery: React.FC<PolaroidGalleryProps> = ({
  onSelectPhoto,
  className = '',
}) => {
  return (
    <section
      aria-label="Wedding Photo Gallery"
      className={`w-full py-4 px-2 sm:px-4 ${className}`}
    >
      {/* Decorative Section Header */}
      <div className="flex items-center justify-center gap-2 mb-3">
        <span className="h-[1px] w-8 sm:w-16 bg-gradient-to-r from-transparent to-gold-400" />
        <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-cinzel tracking-[0.2em] text-burgundy-900 uppercase font-bold">
          <Sparkles className="w-3 h-3 text-gold-600" />
          <span>Cherished Moments • صُوَرُ البَرَكَة</span>
          <Sparkles className="w-3 h-3 text-gold-600" />
        </span>
        <span className="h-[1px] w-8 sm:w-16 bg-gradient-to-l from-transparent to-gold-400" />
      </div>

      {/* Horizontal Touch Swipe Reel (Snap-scroll with no scrollbar) */}
      <div className="flex items-center gap-4 sm:gap-6 overflow-x-auto pb-4 pt-3 px-3 no-scrollbar snap-x snap-mandatory">
        {REAL_WEDDING_PHOTOS.map((photo) => (
          <div
            key={photo.id}
            onClick={() => onSelectPhoto(photo)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectPhoto(photo);
              }
            }}
            aria-label={`View photograph: ${photo.title}`}
            className={`shrink-0 snap-center transition-transform active:scale-95 cursor-pointer ${photo.defaultRotation || ''}`}
          >
            {/* Polaroid Frame Container (140px-176px width) */}
            <div className="group relative polaroid-frame p-2 sm:p-2.5 pb-4 sm:pb-5 w-[145px] sm:w-[172px]">
              {/* Washi-Tape Accent */}
              <div className="washi-tape" />

              {/* Photo Viewport (3:4 ratio) */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-stone-100 rounded-xs border border-stone-200/80 shadow-inner">
                <img
                  src={photo.src}
                  alt={photo.alt || photo.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />

                {/* Zoom overlay hint */}
                <div className="absolute inset-0 bg-burgundy-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-7 h-7 rounded-full bg-white/95 shadow-md flex items-center justify-center text-burgundy-900">
                    <ZoomIn className="w-3.5 h-3.5 text-burgundy-800" />
                  </div>
                </div>
              </div>

              {/* Polaroid Caption */}
              <div className="mt-2 text-center px-0.5">
                <p className="font-script text-xs sm:text-sm text-burgundy-950 font-normal leading-tight truncate">
                  {photo.title}
                </p>
                {photo.arabic && (
                  <p className="font-amiri text-[10px] text-gold-700 leading-none mt-0.5">
                    {photo.arabic}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="text-[10px] sm:text-xs font-serif italic text-stone-500 mt-1 text-center">
        Swipe to explore photographs • Tap to enlarge in high resolution
      </p>
    </section>
  );
};
