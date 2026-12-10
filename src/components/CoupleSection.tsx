import React, { useState } from 'react';
import { weddingData } from '../data/weddingData';
import { GoldDivider, CornerFlourish } from './IslamicOrnament';
import { Heart, Camera, Info } from 'lucide-react';

export const CoupleSection: React.FC = () => {
  const [brideImgError, setBrideImgError] = useState(false);
  const [groomImgError, setGroomImgError] = useState(false);
  const [coupleImgError, setCoupleImgError] = useState(false);
  const [showPhotoGuide, setShowPhotoGuide] = useState(false);

  return (
    <section
      id="couple"
      className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-ivory-50 via-ivory-100 to-ivory-200 text-stone-800 overflow-hidden"
    >
      {/* Decorative Ornaments */}
      <CornerFlourish position="top-left" className="absolute top-6 left-6 w-20 h-20 text-gold-500/40" />
      <CornerFlourish position="top-right" className="absolute top-6 right-6 w-20 h-20 text-gold-500/40" />

      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs sm:text-sm font-cinzel tracking-[0.25em] text-burgundy-800 uppercase font-semibold">
            In The Name of Love & Faith
          </p>
          <h2 className="font-cinzel text-3xl sm:text-4xl lg:text-5xl font-bold text-burgundy-950 mt-2">
            The Blessed Couple
          </h2>
          <p className="font-amiri text-lg sm:text-xl text-gold-700 mt-1">
            العَرُوسَان المُبَارَكَان
          </p>
          <GoldDivider className="my-4" />
          <p className="font-serif italic text-sm sm:text-base text-stone-600">
            "And He has put love and mutual compassion between your hearts."
          </p>

          {/* Quick Photo Upload Helper Toggle */}
          <div className="mt-4">
            <button
              onClick={() => setShowPhotoGuide(!showPhotoGuide)}
              className="inline-flex items-center gap-1.5 text-xs font-cinzel text-burgundy-700 hover:text-burgundy-900 bg-gold-100/70 border border-gold-300 px-3 py-1 rounded-full cursor-pointer transition-colors"
            >
              <Camera className="w-3.5 h-3.5 text-gold-700" />
              <span>{showPhotoGuide ? 'Hide Photo Asset Guide' : 'How to add real wedding photos?'}</span>
            </button>
            {showPhotoGuide && (
              <div className="mt-3 p-3 bg-burgundy-50 border border-gold-400 rounded-xl text-left text-xs font-serif text-burgundy-950 space-y-1">
                <div className="flex items-center gap-1.5 font-semibold font-cinzel text-burgundy-900">
                  <Info className="w-4 h-4 text-gold-700" />
                  <span>Real Photography Asset Paths:</span>
                </div>
                <p>Drop your actual real high-resolution photographs into the following project folders:</p>
                <ul className="list-disc list-inside font-mono text-[11px] text-burgundy-800 pl-2 space-y-0.5">
                  <li>Bride photo: <span className="bg-white px-1.5 py-0.5 rounded border border-burgundy-200">public/images/bride.jpg</span></li>
                  <li>Groom photo: <span className="bg-white px-1.5 py-0.5 rounded border border-burgundy-200">public/images/groom.jpg</span></li>
                  <li>Couple photo: <span className="bg-white px-1.5 py-0.5 rounded border border-burgundy-200">public/images/couple.jpg</span></li>
                </ul>
                <p className="text-[11px] text-stone-600 italic">Images automatically render with responsive gold filigree framing and zero stretching.</p>
              </div>
            )}
          </div>
        </div>

        {/* Bride and Groom Separate Portrait Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-14 max-w-4xl mx-auto mb-16">
          {/* Bride Card */}
          <div className="group relative rounded-3xl bg-white p-6 sm:p-8 shadow-xl border-2 border-gold-300/80 hover:border-gold-500 transition-all duration-300 transform hover:-translate-y-1">
            {/* Islamic Arch & Frame */}
            <div className="relative mx-auto w-full max-w-xs aspect-[4/5] rounded-t-[50%_25%] rounded-b-2xl overflow-hidden border-4 border-gold-400/90 shadow-lg bg-burgundy-950">
              <img
                src={weddingData.couple.bride.photo}
                alt={`The Bride - ${weddingData.couple.bride.fullName}`}
                onError={() => setBrideImgError(true)}
                className={`w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105 ${
                  brideImgError ? 'opacity-90' : ''
                }`}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-burgundy-950/70 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-0 right-0 text-center">
                <span className="font-amiri text-gold-200 text-sm tracking-wide bg-burgundy-900/80 px-3 py-1 rounded-full border border-gold-400/40">
                  {weddingData.couple.bride.arabicName}
                </span>
              </div>
            </div>

            {/* Bride Details */}
            <div className="text-center mt-6 space-y-2">
              <span className="inline-block text-[11px] font-cinzel uppercase tracking-[0.2em] text-gold-700 bg-gold-100/70 px-3 py-1 rounded-full border border-gold-300">
                {weddingData.couple.bride.title}
              </span>
              <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-burgundy-950">
                {weddingData.couple.bride.fullName}
              </h3>
              <p className="font-serif text-sm text-stone-600 font-medium">
                {weddingData.couple.bride.parents}
              </p>
              <p className="font-serif italic text-xs sm:text-sm text-stone-500 max-w-sm mx-auto pt-1">
                "{weddingData.couple.bride.bio}"
              </p>
            </div>
          </div>

          {/* Groom Card */}
          <div className="group relative rounded-3xl bg-white p-6 sm:p-8 shadow-xl border-2 border-gold-300/80 hover:border-gold-500 transition-all duration-300 transform hover:-translate-y-1">
            {/* Islamic Arch & Frame */}
            <div className="relative mx-auto w-full max-w-xs aspect-[4/5] rounded-t-[50%_25%] rounded-b-2xl overflow-hidden border-4 border-gold-400/90 shadow-lg bg-burgundy-950">
              <img
                src={weddingData.couple.groom.photo}
                alt={`The Groom - ${weddingData.couple.groom.fullName}`}
                onError={() => setGroomImgError(true)}
                className={`w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105 ${
                  groomImgError ? 'opacity-90' : ''
                }`}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-burgundy-950/70 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-0 right-0 text-center">
                <span className="font-amiri text-gold-200 text-sm tracking-wide bg-burgundy-900/80 px-3 py-1 rounded-full border border-gold-400/40">
                  {weddingData.couple.groom.arabicName}
                </span>
              </div>
            </div>

            {/* Groom Details */}
            <div className="text-center mt-6 space-y-2">
              <span className="inline-block text-[11px] font-cinzel uppercase tracking-[0.2em] text-gold-700 bg-gold-100/70 px-3 py-1 rounded-full border border-gold-300">
                {weddingData.couple.groom.title}
              </span>
              <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-burgundy-950">
                {weddingData.couple.groom.fullName}
              </h3>
              <p className="font-serif text-sm text-stone-600 font-medium">
                {weddingData.couple.groom.parents}
              </p>
              <p className="font-serif italic text-xs sm:text-sm text-stone-500 max-w-sm mx-auto pt-1">
                "{weddingData.couple.groom.bio}"
              </p>
            </div>
          </div>
        </div>

        {/* Combined Couple Portrait Banner */}
        <div className="relative rounded-3xl bg-gradient-to-r from-burgundy-950 via-burgundy-900 to-burgundy-950 p-6 sm:p-10 border-2 border-gold-400 shadow-2xl text-stone-100 max-w-4xl mx-auto overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Couple Image Frame */}
            <div className="md:col-span-5 relative">
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border-2 border-gold-400 shadow-gold-md">
                <img
                  src={weddingData.couple.couplePhoto}
                  alt={`${weddingData.couple.bride.name} and ${weddingData.couple.groom.name}`}
                  onError={() => setCoupleImgError(true)}
                  className={`w-full h-full object-cover object-center ${coupleImgError ? 'opacity-90' : ''}`}
                  loading="lazy"
                />
              </div>
            </div>

            {/* Couple Blessing & Dua */}
            <div className="md:col-span-7 text-center md:text-left space-y-3">
              <div className="flex items-center justify-center md:justify-start gap-2 text-gold-400">
                <Heart className="w-4 h-4 fill-gold-400" />
                <span className="text-xs font-cinzel tracking-widest uppercase">Sacred Union</span>
              </div>
              <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-gold-200">
                Two Families United in Barakah
              </h3>
              <p className="font-serif text-sm text-stone-300 leading-relaxed">
                As Fatima & Zayan embark on this blessed matrimonial journey, we humbly request your prayers, goodwill, and warm presence to celebrate this memorable chapter.
              </p>
              <div className="pt-2">
                <p className="font-amiri text-lg text-gold-300">
                  {weddingData.invitationWording.closingDua}
                </p>
                <p className="text-xs font-serif italic text-gold-400/80 mt-1">
                  "{weddingData.invitationWording.closingDuaTranslation}"
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
