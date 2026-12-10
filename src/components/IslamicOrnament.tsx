import React from 'react';

/**
 * High-resolution SVG Bismillah Calligraphy (Scalable vector).
 * Crisp on retina and 4K displays.
 */
export const BismillahCalligraphy: React.FC<{ className?: string }> = ({ className = "h-16 w-auto" }) => (
  <svg
    viewBox="0 0 600 130"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`mx-auto ${className}`}
  >
    <defs>
      <linearGradient id="bismillahGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFF2B2" />
        <stop offset="50%" stopColor="#D4AF37" />
        <stop offset="100%" stopColor="#9C7924" />
      </linearGradient>
      <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="3" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    {/* Arabic Calligraphy: Bismillahir Rahmanir Raheem */}
    <g fill="url(#bismillahGold)" filter="url(#goldGlow)">
      <path d="M 50 65 Q 120 20, 200 65 T 350 65 T 500 55 T 570 70" stroke="url(#bismillahGold)" strokeWidth="3" fill="none" strokeLinecap="round" />
      <text
        x="300"
        y="80"
        fontFamily="'Amiri', 'Traditional Arabic', serif"
        fontSize="54"
        fontWeight="bold"
        textAnchor="middle"
        letterSpacing="2"
      >
        بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
      </text>
    </g>
  </svg>
);

/**
 * Ornate Gold Divider with Center Rosette
 */
export const GoldDivider: React.FC<{ className?: string }> = ({ className = "my-6" }) => (
  <div className={`flex items-center justify-center gap-3 w-full max-w-md mx-auto ${className}`}>
    <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-gold-400 to-gold-500 opacity-60" />
    <div className="flex items-center gap-1.5 text-gold-400">
      <span className="w-1.5 h-1.5 rotate-45 border border-gold-400 bg-gold-200/40 inline-block" />
      <span className="w-2.5 h-2.5 rotate-45 border border-gold-400 bg-gold-400 inline-block" />
      <svg className="w-5 h-5 text-gold-400" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2L14.39 8.26L21 9.27L16.5 14.14L17.77 21L12 17.77L6.23 21L7.5 14.14L3 9.27L9.61 8.26L12 2Z" />
      </svg>
      <span className="w-2.5 h-2.5 rotate-45 border border-gold-400 bg-gold-400 inline-block" />
      <span className="w-1.5 h-1.5 rotate-45 border border-gold-400 bg-gold-200/40 inline-block" />
    </div>
    <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-gold-400 to-gold-500 opacity-60" />
  </div>
);

/**
 * Royal Corner Flourish
 */
export const CornerFlourish: React.FC<{
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  className?: string;
}> = ({ position, className = "w-16 h-16" }) => {
  const getTransform = () => {
    switch (position) {
      case 'top-right':
        return 'scaleX(-1)';
      case 'bottom-left':
        return 'scaleY(-1)';
      case 'bottom-right':
        return 'scale(-1, -1)';
      default:
        return 'none';
    }
  };

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none text-gold-400/70 ${className}`}
      style={{ transform: getTransform() }}
    >
      <path
        d="M 5 5 L 80 5 C 45 5, 5 45, 5 80 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M 12 12 L 65 12 C 35 12, 12 35, 12 65 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeDasharray="2,2"
      />
      <circle cx="16" cy="16" r="3" fill="currentColor" />
      <path
        d="M 5 5 Q 35 15, 45 45 Q 15 35, 5 5"
        fill="currentColor"
        opacity="0.25"
      />
    </svg>
  );
};

/**
 * Exquisite Royal Floral Rose Corner & Background Branch
 */
export const FloralRoseCorner: React.FC<{
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  className?: string;
}> = ({ position = 'top-left', className = "w-44 h-44" }) => {
  const getTransform = () => {
    switch (position) {
      case 'top-right':
        return 'scaleX(-1)';
      case 'bottom-left':
        return 'scaleY(-1)';
      case 'bottom-right':
        return 'scale(-1, -1)';
      default:
        return 'none';
    }
  };

  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none ${className}`}
      style={{ transform: getTransform() }}
    >
      <defs>
        <linearGradient id="roseRed" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C93B4E" />
          <stop offset="50%" stopColor="#8E1425" />
          <stop offset="100%" stopColor="#550B16" />
        </linearGradient>
        <linearGradient id="roseGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF2B2" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#8C6D1F" />
        </linearGradient>
      </defs>

      {/* Main Curved Floral Vine */}
      <path
        d="M 10 10 Q 70 20, 110 70 T 170 170"
        stroke="url(#roseGold)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M 10 10 Q 20 70, 70 110 T 170 170"
        stroke="url(#roseGold)"
        strokeWidth="1.5"
        strokeDasharray="4,3"
        opacity="0.6"
      />

      {/* Center Blooming Rose Flower */}
      <g transform="translate(65, 65)">
        <circle cx="0" cy="0" r="28" fill="url(#roseRed)" opacity="0.9" />
        {/* Layered Rose Petals */}
        <path d="M -18 -8 C -22 -20, -5 -25, 0 -18 C 5 -25, 22 -20, 18 -8 C 24 0, 18 18, 0 22 C -18 18, -24 0, -18 -8 Z" fill="none" stroke="url(#roseGold)" strokeWidth="1.5" />
        <path d="M -10 -4 C -12 -12, -2 -15, 0 -10 C 2 -15, 12 -12, 10 -4 C 14 2, 10 12, 0 14 C -10 12, -14 2, -10 -4 Z" fill="#750E1D" stroke="url(#roseGold)" strokeWidth="1.2" />
        <circle cx="0" cy="0" r="5" fill="url(#roseGold)" />
      </g>

      {/* Small Secondary Rose Bud */}
      <g transform="translate(130, 130)">
        <circle cx="0" cy="0" r="16" fill="url(#roseRed)" opacity="0.85" />
        <path d="M -8 -4 Q 0 -12, 8 -4 Q 10 6, 0 10 Q -10 6, -8 -4" fill="none" stroke="url(#roseGold)" strokeWidth="1.2" />
        <circle cx="0" cy="0" r="3" fill="url(#roseGold)" />
      </g>

      {/* Tertiary Rose Bud Near Corner */}
      <g transform="translate(25, 25)">
        <circle cx="0" cy="0" r="12" fill="url(#roseRed)" opacity="0.8" />
        <circle cx="0" cy="0" r="2.5" fill="url(#roseGold)" />
      </g>

      {/* Delicate Gold Botanical Leaves */}
      <path d="M 40 45 C 30 30, 45 15, 60 25 C 50 35, 45 40, 40 45 Z" fill="url(#roseGold)" opacity="0.75" />
      <path d="M 45 40 C 30 30, 15 45, 25 60 C 35 50, 40 45, 45 40 Z" fill="url(#roseGold)" opacity="0.75" />
      <path d="M 95 90 C 85 75, 100 60, 115 70 C 105 80, 100 85, 95 90 Z" fill="url(#roseGold)" opacity="0.75" />
      <path d="M 90 95 C 75 85, 60 100, 70 115 C 80 105, 85 100, 90 95 Z" fill="url(#roseGold)" opacity="0.75" />
      <path d="M 150 145 C 140 130, 155 115, 170 125 C 160 135, 155 140, 150 145 Z" fill="url(#roseGold)" opacity="0.65" />

      {/* Ornamental Floral Tendrils & Dots */}
      <circle cx="95" cy="40" r="3" fill="url(#roseGold)" />
      <circle cx="40" cy="95" r="3" fill="url(#roseGold)" />
      <circle cx="150" cy="95" r="2.5" fill="url(#roseGold)" />
      <circle cx="95" cy="150" r="2.5" fill="url(#roseGold)" />
    </svg>
  );
};

/**
 * Wax Seal Badge SVG
 */
export const WaxSealBadge: React.FC<{
  monogram?: string;
  onClick?: () => void;
  className?: string;
}> = ({ monogram = "F & F", onClick, className = "w-24 h-24" }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label="Wax Seal Button"
    className={`relative group cursor-pointer focus:outline-none transition-transform hover:scale-105 active:scale-95 ${className}`}
  >
    <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-wax-seal">
      <defs>
        <radialGradient id="waxGrad" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#A72437" />
          <stop offset="60%" stopColor="#6B0F1D" />
          <stop offset="100%" stopColor="#2A050A" />
        </radialGradient>
        <linearGradient id="sealGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF2B2" />
          <stop offset="60%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#8C6D1F" />
        </linearGradient>
      </defs>
      {/* Wax Blob Perimeter */}
      <path
        d="M50 4 C65 2, 78 12, 86 24 C95 36, 96 52, 91 66 C86 80, 72 92, 57 95 C42 98, 26 92, 15 82 C4 72, 3 56, 8 42 C13 28, 25 15, 38 7 C42 4, 46 4, 50 4 Z"
        fill="url(#waxGrad)"
        stroke="#4D0913"
        strokeWidth="1.5"
      />
      {/* Inner Ring */}
      <circle cx="50" cy="50" r="36" fill="none" stroke="url(#sealGold)" strokeWidth="1.5" opacity="0.8" />
      <circle cx="50" cy="50" r="32" fill="none" stroke="url(#sealGold)" strokeWidth="0.75" strokeDasharray="3,2" opacity="0.6" />
      {/* Monogram text */}
      <text
        x="50"
        y="58"
        fontFamily="'Cinzel', serif"
        fontSize="19"
        fontWeight="bold"
        fill="url(#sealGold)"
        textAnchor="middle"
        letterSpacing="1"
      >
        {monogram}
      </text>
    </svg>
  </button>
);
