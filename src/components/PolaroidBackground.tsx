import React from 'react';
import { REAL_WEDDING_PHOTOS, type PolaroidPhoto } from '../data/polaroidPhotos';
import { PhotoLightbox } from './PhotoLightbox';
import { ZoomIn } from 'lucide-react';

export { PhotoLightbox, type PolaroidPhoto, REAL_WEDDING_PHOTOS };
export const POLAROID_PHOTOS = REAL_WEDDING_PHOTOS;
export const PolaroidLightbox = PhotoLightbox;

export interface HangingPolaroidProps {
  photo: PolaroidPhoto;
  onClick: (photo: PolaroidPhoto) => void;
  stringLength?: number;
  animationClass?: string;
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  showPin?: boolean;
}

/**
 * Authentic Hanging Polaroid Suspended by String and Wooden Clothespin
 */
export const HangingPolaroid: React.FC<HangingPolaroidProps> = ({
  photo,
  onClick,
  stringLength = 65,
  animationClass = 'animate-hang-1',
  className = '',
  size = 'md',
  showPin = true,
}) => {
  const sizeClasses = {
    xs: 'w-24 sm:w-28',
    sm: 'w-28 sm:w-36 md:w-40',
    md: 'w-32 sm:w-40 md:w-48 lg:w-52',
    lg: 'w-40 sm:w-48 md:w-56',
  }[size];

  return (
    <div className={`relative flex flex-col items-center ${animationClass} ${className} z-[2]`}>
      {/* Hanging Mount Point: Fairy Light / Golden Brass Pin */}
      {showPin && (
        <div className="relative flex items-center justify-center shrink-0 z-30">
          <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-gradient-to-br from-gold-200 via-gold-400 to-gold-600 border border-gold-100 shadow-[0_0_10px_rgba(212,175,55,0.9)] animate-pulse" />
        </div>
      )}

      {/* Hanging Twine String */}
      <div
        className="hanging-twine shrink-0"
        style={{ height: `${stringLength}px` }}
      />

      {/* Realistic Wooden Clothespin Clamped to Top */}
      <div className="-mt-3 mb-[-12px] z-25 relative wooden-clothespin shrink-0" />

      {/* Polaroid Card */}
      <div
        onClick={(e) => {
          e.stopPropagation();
          onClick(photo);
        }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onClick(photo);
          }
        }}
        aria-label={`View photo of ${photo.title}`}
        className={`group relative polaroid-frame p-2 sm:p-2.5 pb-4 sm:pb-5 cursor-pointer select-none polaroid-interactive-item ${sizeClasses}`}
      >
        {/* Real Photograph with object-cover */}
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-stone-100 rounded-xs border border-stone-200/80 shadow-inner">
          <img
            src={photo.src}
            alt={photo.alt || photo.title}
            loading="lazy"
            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />

          {/* Hover zoom overlay */}
          <div className="absolute inset-0 bg-burgundy-950/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/95 shadow-md flex items-center justify-center text-burgundy-900 transform group-hover:scale-110 transition-transform">
              <ZoomIn className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-burgundy-800" />
            </div>
          </div>
        </div>

        {/* Polaroid Caption */}
        <div className="mt-2 text-center px-0.5">
          <p className="font-script text-xs sm:text-sm text-burgundy-950 font-normal leading-tight truncate">
            {photo.title}
          </p>
          {photo.arabic && (
            <p className="font-amiri text-[10px] text-gold-700 leading-none mt-0.5 hidden sm:block">
              {photo.arabic}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

interface PolaroidCardProps {
  photo: PolaroidPhoto;
  onClick: (photo: PolaroidPhoto) => void;
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  washiTapeVariant?: 'gold' | 'rose' | 'default';
}

/**
 * Authentic Scrapbook Polaroid Card with Washi Tape (legacy support)
 */
export const PolaroidCard: React.FC<PolaroidCardProps> = ({
  photo,
  onClick,
  className = '',
  size = 'md',
  washiTapeVariant = 'default',
}) => {
  const sizeClasses = {
    xs: 'w-24 sm:w-28',
    sm: 'w-28 sm:w-36 md:w-40',
    md: 'w-36 sm:w-44 md:w-48 lg:w-52',
    lg: 'w-44 sm:w-52 md:w-60',
  }[size];

  const washiClass = {
    default: 'washi-tape',
    gold: 'washi-tape washi-tape-gold',
    rose: 'washi-tape washi-tape-rose',
  }[washiTapeVariant];

  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        onClick(photo);
      }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick(photo);
        }
      }}
      aria-label={`View photo of ${photo.title}`}
      className={`group relative polaroid-frame p-2 sm:p-2.5 pb-4 sm:pb-5 cursor-pointer select-none polaroid-interactive-item ${photo.animationClass || ''} ${sizeClasses} ${className}`}
    >
      <div className={washiClass} />

      <div className="relative aspect-[3/4] w-full overflow-hidden bg-stone-100 rounded-xs border border-stone-200/80 shadow-inner">
        <img
          src={photo.src}
          alt={photo.alt || photo.title}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-burgundy-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div className="w-7 h-7 rounded-full bg-white/95 shadow-md flex items-center justify-center text-burgundy-900">
            <ZoomIn className="w-3.5 h-3.5 text-burgundy-800" />
          </div>
        </div>
      </div>

      <div className="mt-2 text-center px-0.5">
        <p className="font-script text-xs sm:text-sm text-burgundy-950 font-normal leading-tight truncate">
          {photo.title}
        </p>
        {photo.arabic && (
          <p className="font-amiri text-[10px] text-gold-700 leading-none mt-0.5 hidden sm:block">
            {photo.arabic}
          </p>
        )}
      </div>
    </div>
  );
};

export type PolaroidSection = 'hero' | 'countdown' | 'events' | 'location' | 'footer' | 'envelope';

interface PolaroidBackgroundProps {
  section?: PolaroidSection;
  onSelectPhoto: (photo: PolaroidPhoto) => void;
  className?: string;
}

/**
 * Hanging Polaroids Background Engine
 * Renders authentic hanging polaroids suspended from strings and wooden clips,
 * randomly distributed across the screen background with realistic swaying animations.
 */
export const PolaroidBackground: React.FC<PolaroidBackgroundProps> = ({
  section = 'hero',
  onSelectPhoto,
  className = '',
}) => {
  const couplePortrait = REAL_WEDDING_PHOTOS.find((p) => p.id === 'couple-portrait')!;
  const bridePortrait = REAL_WEDDING_PHOTOS.find((p) => p.id === 'bride-portrait')!;
  const coupleWalking = REAL_WEDDING_PHOTOS.find((p) => p.id === 'couple-walking')!;
  const coupleTogether = REAL_WEDDING_PHOTOS.find((p) => p.id === 'couple-together')!;
  const handsDetail = REAL_WEDDING_PHOTOS.find((p) => p.id === 'hands-detail')!;

  // 1. OPENING ENVELOPE: Hanging Polaroids suspended from the top
  if (section === 'envelope') {
    return (
      <div className={`absolute inset-0 overflow-hidden pointer-events-none z-[2] ${className}`} aria-hidden="true">
        {/* Top subtle clothesline garland line */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold-400/40 to-transparent" />

        {/* Upper Left Hanging Polaroid */}
        <div className="absolute top-0 left-3 sm:left-8 2xl:left-16">
          <HangingPolaroid
            photo={couplePortrait}
            onClick={onSelectPhoto}
            stringLength={70}
            size="sm"
            animationClass="animate-hang-1"
          />
        </div>

        {/* Upper Right Hanging Polaroid */}
        <div className="absolute top-0 right-3 sm:right-8 2xl:right-16">
          <HangingPolaroid
            photo={bridePortrait}
            onClick={onSelectPhoto}
            stringLength={95}
            size="sm"
            animationClass="animate-hang-2"
          />
        </div>

        {/* Lower Left Hanging Accent (Desktop only) */}
        <div className="hidden lg:block absolute top-72 left-6 2xl:left-20">
          <HangingPolaroid
            photo={handsDetail}
            onClick={onSelectPhoto}
            stringLength={60}
            size="xs"
            animationClass="animate-hang-3"
          />
        </div>

        {/* Lower Right Hanging Accent (Desktop only) */}
        <div className="hidden lg:block absolute top-72 right-6 2xl:right-20">
          <HangingPolaroid
            photo={coupleTogether}
            onClick={onSelectPhoto}
            stringLength={75}
            size="xs"
            animationClass="animate-hang-4"
          />
        </div>
      </div>
    );
  }

  // 2. WEDDING HERO: Authentic Random Hanging Polaroids across the screen!
  if (section === 'hero') {
    return (
      <div className={`absolute inset-0 overflow-hidden pointer-events-none z-[2] ${className}`} aria-hidden="true">
        {/* Curved Clothesline / Twine Garland strung across top */}
        <svg
          className="absolute top-0 left-0 w-full h-20 pointer-events-none opacity-40"
          preserveAspectRatio="none"
          viewBox="0 0 1200 60"
        >
          <path
            d="M0,8 Q300,32 600,16 T1200,10"
            fill="none"
            stroke="#C5A059"
            strokeWidth="1.5"
            strokeDasharray="5 3"
          />
        </svg>

        {/* Polaroid 1: Upper-Left (Couple Portrait) - Visible on mobile & desktop */}
        <div className="absolute top-0 left-2 sm:left-4 xl:left-8 2xl:left-14">
          <HangingPolaroid
            photo={couplePortrait}
            onClick={onSelectPhoto}
            stringLength={40}
            size="md"
            animationClass="animate-hang-1"
            className="scale-90 sm:scale-100"
          />
        </div>

        {/* Polaroid 2: Upper-Right (Bride Portrait) - Visible on mobile & desktop */}
        <div className="absolute top-0 right-2 sm:right-4 xl:right-8 2xl:right-14">
          <HangingPolaroid
            photo={bridePortrait}
            onClick={onSelectPhoto}
            stringLength={60}
            size="md"
            animationClass="animate-hang-2"
            className="scale-90 sm:scale-100"
          />
        </div>

        {/* Polaroid 3: Mid-Left Hanging Deeper (Couple Walking) */}
        <div className="hidden sm:block absolute top-0 left-[11%] lg:left-[14%] 2xl:left-[17%]">
          <HangingPolaroid
            photo={coupleWalking}
            onClick={onSelectPhoto}
            stringLength={120}
            size="sm"
            animationClass="animate-hang-3"
          />
        </div>

        {/* Polaroid 4: Mid-Right Hanging Deeper (Couple Together) */}
        <div className="hidden sm:block absolute top-0 right-[11%] lg:right-[14%] 2xl:right-[17%]">
          <HangingPolaroid
            photo={coupleTogether}
            onClick={onSelectPhoto}
            stringLength={135}
            size="sm"
            animationClass="animate-hang-4"
          />
        </div>

        {/* Polaroid 5: Lower-Left Outer Margin (Hands Detail / Rings) */}
        <div className="hidden xl:block absolute top-80 left-3 2xl:left-10">
          <HangingPolaroid
            photo={handsDetail}
            onClick={onSelectPhoto}
            stringLength={80}
            size="sm"
            animationClass="animate-hang-5"
          />
        </div>

        {/* Polaroid 6: Lower-Right Outer Margin (Faizal & Fathima in Barakah) */}
        <div className="hidden xl:block absolute top-80 right-3 2xl:right-10">
          <HangingPolaroid
            photo={couplePortrait}
            onClick={onSelectPhoto}
            stringLength={95}
            size="sm"
            animationClass="animate-hang-6"
          />
        </div>
      </div>
    );
  }

  // 3. COUNTDOWN: Hanging polaroids at side margins
  if (section === 'countdown') {
    return (
      <div className={`absolute inset-0 overflow-hidden pointer-events-none z-[2] ${className}`} aria-hidden="true">
        <div className="absolute top-0 left-3 sm:left-8 2xl:left-16">
          <HangingPolaroid
            photo={handsDetail}
            onClick={onSelectPhoto}
            stringLength={50}
            size="sm"
            animationClass="animate-hang-1"
          />
        </div>
        <div className="absolute top-0 right-3 sm:right-8 2xl:right-16">
          <HangingPolaroid
            photo={coupleTogether}
            onClick={onSelectPhoto}
            stringLength={70}
            size="sm"
            animationClass="animate-hang-2"
          />
        </div>
      </div>
    );
  }

  // 4. EVENTS (NIKAH CEREMONY): Hanging polaroids at side margins
  if (section === 'events') {
    return (
      <div className={`absolute inset-0 overflow-hidden pointer-events-none z-[2] ${className}`} aria-hidden="true">
        <div className="absolute top-0 left-4 sm:left-10 2xl:left-18">
          <HangingPolaroid
            photo={coupleWalking}
            onClick={onSelectPhoto}
            stringLength={55}
            size="sm"
            animationClass="animate-hang-3"
          />
        </div>
        <div className="absolute top-0 right-4 sm:right-10 2xl:right-18">
          <HangingPolaroid
            photo={bridePortrait}
            onClick={onSelectPhoto}
            stringLength={75}
            size="sm"
            animationClass="animate-hang-4"
          />
        </div>
      </div>
    );
  }

  // 5. LOCATION: Hanging polaroids
  if (section === 'location') {
    return (
      <div className={`absolute inset-0 overflow-hidden pointer-events-none z-[2] ${className}`} aria-hidden="true">
        <div className="absolute top-0 left-4 sm:left-10 2xl:left-18">
          <HangingPolaroid
            photo={coupleTogether}
            onClick={onSelectPhoto}
            stringLength={60}
            size="sm"
            animationClass="animate-hang-5"
          />
        </div>
        <div className="absolute top-0 right-4 sm:right-10 2xl:right-18">
          <HangingPolaroid
            photo={handsDetail}
            onClick={onSelectPhoto}
            stringLength={80}
            size="sm"
            animationClass="animate-hang-6"
          />
        </div>
      </div>
    );
  }

  // 6. FOOTER: Hanging polaroids
  if (section === 'footer') {
    return (
      <div className={`absolute inset-0 overflow-hidden pointer-events-none z-[2] ${className}`} aria-hidden="true">
        <div className="absolute top-0 left-6 2xl:left-16">
          <HangingPolaroid
            photo={coupleWalking}
            onClick={onSelectPhoto}
            stringLength={45}
            size="sm"
            animationClass="animate-hang-1"
          />
        </div>
        <div className="absolute top-0 right-6 2xl:right-16">
          <HangingPolaroid
            photo={couplePortrait}
            onClick={onSelectPhoto}
            stringLength={65}
            size="sm"
            animationClass="animate-hang-2"
          />
        </div>
      </div>
    );
  }

  return null;
};
