import React, { useState, useEffect, useCallback } from 'react';
import { weddingData, type GalleryPhoto } from '../data/weddingData';
import { GoldDivider, CornerFlourish } from './IslamicOrnament';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';

export const PhotoGallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = ['All', 'Couple', 'Nikah', 'Ceremony', 'Moments'];

  const filteredPhotos = selectedCategory === 'All'
    ? weddingData.gallery
    : weddingData.gallery.filter((p) => p.category === selectedCategory);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    document.body.style.overflow = 'unset';
  }, []);

  const showNext = useCallback(() => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length);
    }
  }, [lightboxIndex, filteredPhotos.length]);

  const showPrev = useCallback(() => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length);
    }
  }, [lightboxIndex, filteredPhotos.length]);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showNext();
      if (e.key === 'ArrowLeft') showPrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, closeLightbox, showNext, showPrev]);

  return (
    <section
      id="gallery"
      className="relative py-20 px-4 sm:px-6 lg:px-8 bg-ivory-50 text-stone-800 overflow-hidden"
    >
      <CornerFlourish position="top-left" className="absolute top-6 left-6 w-20 h-20 text-gold-500/40" />
      <CornerFlourish position="top-right" className="absolute top-6 right-6 w-20 h-20 text-gold-500/40" />

      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs sm:text-sm font-cinzel tracking-[0.25em] text-burgundy-800 uppercase font-semibold">
            Precious Memories
          </p>
          <h2 className="font-cinzel text-3xl sm:text-4xl lg:text-5xl font-bold text-burgundy-950 mt-2">
            Wedding Moments & Gallery
          </h2>
          <p className="font-amiri text-lg sm:text-xl text-gold-700 mt-1">
            مَعْرِضُ الصُّوَرِ وَالذِّكْرَيَات
          </p>
          <GoldDivider className="my-4" />
          <p className="font-serif italic text-sm sm:text-base text-stone-600">
            A glimpse into the cherished moments of love, grace, and family celebrations.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-1.5 rounded-full font-cinzel text-xs font-semibold tracking-wider transition-all cursor-pointer ${
                selectedCategory === category
                  ? 'bg-burgundy-900 text-gold-200 border-2 border-gold-400 shadow-gold-sm scale-105'
                  : 'bg-white text-stone-700 border border-gold-300/70 hover:border-gold-500 hover:text-burgundy-900'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Responsive Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
          {filteredPhotos.map((photo: GalleryPhoto, index: number) => (
            <div
              key={photo.id}
              onClick={() => openLightbox(index)}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-burgundy-950 border-2 border-gold-300/80 hover:border-gold-500 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
            >
              <img
                src={photo.image}
                alt={photo.alt}
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
              />

              {/* Gradient Overlay & Hover Information */}
              <div className="absolute inset-0 bg-gradient-to-t from-burgundy-950/90 via-burgundy-950/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-white">
                <span className="text-[10px] font-cinzel tracking-widest text-gold-400 uppercase">
                  {photo.category}
                </span>
                <h4 className="font-cinzel text-lg font-bold text-gold-100 mt-0.5">
                  {photo.title}
                </h4>
                <p className="font-serif italic text-xs text-stone-300 line-clamp-1 mt-1">
                  {photo.caption}
                </p>
                <div className="mt-2 inline-flex items-center gap-1 text-gold-300 text-xs font-cinzel">
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>Click to view</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxIndex !== null && filteredPhotos[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-burgundy-950/95 backdrop-blur-xl flex flex-col items-center justify-between p-4 sm:p-6"
        >
          {/* Top Bar: Title & Close Button */}
          <div className="w-full max-w-5xl flex items-center justify-between text-gold-200 py-2 border-b border-gold-500/30">
            <div>
              <span className="text-xs font-cinzel uppercase tracking-widest text-gold-400 block">
                {filteredPhotos[lightboxIndex].category} • {lightboxIndex + 1} of {filteredPhotos.length}
              </span>
              <h3 className="font-cinzel text-lg sm:text-xl font-bold text-gold-100">
                {filteredPhotos[lightboxIndex].title}
              </h3>
            </div>
            <button
              onClick={closeLightbox}
              aria-label="Close Lightbox"
              className="p-2 rounded-full text-gold-300 hover:text-white hover:bg-burgundy-900 focus:outline-none transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Center Image Container with Previous & Next controls */}
          <div className="relative w-full max-w-5xl flex-1 flex items-center justify-center my-4 overflow-hidden">
            {/* Prev Button */}
            <button
              onClick={showPrev}
              aria-label="Previous Photo"
              className="absolute left-2 sm:left-4 z-10 p-2.5 rounded-full bg-burgundy-900/80 hover:bg-burgundy-800 text-gold-300 hover:text-gold-100 border border-gold-400/50 shadow-lg transition-transform hover:scale-110 cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Displayed Image */}
            <div className="max-w-4xl max-h-[70vh] rounded-2xl overflow-hidden border-2 border-gold-400 shadow-2xl bg-black">
              <img
                src={filteredPhotos[lightboxIndex].image}
                alt={filteredPhotos[lightboxIndex].alt}
                className="w-full h-full object-contain max-h-[70vh]"
              />
            </div>

            {/* Next Button */}
            <button
              onClick={showNext}
              aria-label="Next Photo"
              className="absolute right-2 sm:right-4 z-10 p-2.5 rounded-full bg-burgundy-900/80 hover:bg-burgundy-800 text-gold-300 hover:text-gold-100 border border-gold-400/50 shadow-lg transition-transform hover:scale-110 cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Bottom Caption */}
          <div className="w-full max-w-3xl text-center py-2">
            <p className="font-serif italic text-sm text-stone-300">
              "{filteredPhotos[lightboxIndex].caption}"
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
