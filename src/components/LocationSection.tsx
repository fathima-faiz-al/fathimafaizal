import React, { useState } from 'react';
import { weddingData } from '../data/weddingData';
import { GoldDivider, CornerFlourish } from './IslamicOrnament';
import { getGoogleMapsDirectionsUrl, getGoogleMapsEmbedUrl, copyToClipboard } from '../utils/googleMaps';
import { PolaroidBackground, type PolaroidPhoto } from './PolaroidBackground';
import { PhotoLightbox } from './PhotoLightbox';
import { MapPin, Navigation, Copy, Check, ExternalLink, Phone, Compass } from 'lucide-react';

export const LocationSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [activePhoto, setActivePhoto] = useState<PolaroidPhoto | null>(null);

  // Use the exact Google Maps link provided: https://maps.app.goo.gl/iisqWh1SnviZx5Ni9
  const directionsUrl = weddingData.venue.mapsUrl || getGoogleMapsDirectionsUrl(weddingData.venue.fullAddress);
  const embedUrl = getGoogleMapsEmbedUrl(weddingData.venue.fullAddress);

  const handleCopyAddress = async () => {
    const success = await copyToClipboard(weddingData.venue.fullAddress);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <>
      <section
        id="location"
        className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-ivory-100 via-white to-ivory-100 text-stone-800 overflow-hidden"
      >
        <CornerFlourish position="top-left" className="absolute top-6 left-6 w-20 h-20 text-gold-500/40" />
        <CornerFlourish position="top-right" className="absolute top-6 right-6 w-20 h-20 text-gold-500/40" />

        {/* Hanging Polaroids for Location Section */}
        <PolaroidBackground section="location" onSelectPhoto={(p) => setActivePhoto(p)} />

        <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs sm:text-sm font-cinzel tracking-[0.25em] text-burgundy-800 uppercase font-semibold">
            Venue & Map Directions
          </p>
          <h2 className="font-cinzel text-3xl sm:text-4xl lg:text-5xl font-bold text-burgundy-950 mt-2">
            Nikah Ceremony Venue
          </h2>
          <p className="font-amiri text-lg sm:text-xl text-gold-700 mt-1">
            مَوْقِعُ الحَفْلِ وَخَرِيطَةُ الوُصُول
          </p>
          <GoldDivider className="my-4" />
          <p className="font-serif italic text-sm sm:text-base text-stone-600">
            Easily navigate to the mosque with 1-click turn-by-turn directions on Google Maps for Android, iPhone, or Desktop.
          </p>
        </div>

        {/* Main Grid: Venue Information Card + Google Maps Embed */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-6xl mx-auto">
          {/* Left Column: Venue Details Card */}
          <div className="lg:col-span-5 rounded-3xl bg-burgundy-950 text-white p-6 sm:p-8 border-2 border-gold-400 shadow-xl flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/20 border border-gold-400/40 text-gold-300 mb-6">
                <Compass className="w-4 h-4 text-gold-400" />
                <span className="text-xs font-cinzel font-semibold tracking-wider uppercase">
                  Destination Guide
                </span>
              </div>

              {/* Venue Name & Halls */}
              <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-gold-100 mb-2">
                {weddingData.venue.name}
              </h3>
              <p className="text-gold-300 font-cinzel text-sm font-semibold mb-4">
                {weddingData.venue.hall}
              </p>

              <div className="h-[1px] w-full bg-gold-500/30 my-4" />

              {/* Full Address Block */}
              <div className="space-y-4 font-serif text-sm text-stone-200">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-cinzel text-xs font-semibold text-gold-300 tracking-wider uppercase block">
                      Address:
                    </span>
                    <p className="leading-relaxed mt-0.5 font-medium text-gold-100 text-base">
                      {weddingData.venue.fullAddress}
                    </p>
                    <p className="text-xs text-stone-400 mt-0.5">
                      Mudaliyarpatti
                    </p>
                  </div>
                </div>

                {weddingData.venue.contactPhone && (
                  <div className="flex items-center gap-3 pt-2">
                    <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                    <a
                      href={`tel:${weddingData.venue.contactPhone}`}
                      className="text-xs text-gold-300 hover:text-gold-200 underline"
                    >
                      Venue Inquiries: {weddingData.venue.contactPhone}
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Navigation Actions */}
            <div className="pt-8 space-y-3">
              {/* Primary: Get Directions Button */}
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="get-directions-btn"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-gradient-to-r from-gold-400 via-gold-300 to-gold-500 hover:from-gold-300 hover:to-gold-400 text-burgundy-950 font-cinzel font-bold text-sm tracking-wider rounded-full shadow-gold-md hover:shadow-gold-lg transition-all transform hover:-translate-y-0.5 cursor-pointer text-center"
              >
                <Navigation className="w-4 h-4" />
                <span>OPEN IN GOOGLE MAPS</span>
                <ExternalLink className="w-3.5 h-3.5 ml-0.5" />
              </a>

              {/* Secondary: Copy Address Button */}
              <button
                type="button"
                onClick={handleCopyAddress}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-burgundy-900/80 hover:bg-burgundy-900 text-gold-300 hover:text-gold-100 border border-gold-400/50 font-cinzel text-xs font-semibold tracking-wider transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-green-400" />
                    <span>Address Copied to Clipboard!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-gold-400" />
                    <span>Copy Venue Address</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Embedded Responsive Google Map */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden border-2 border-gold-300 shadow-xl bg-stone-100 flex flex-col min-h-[400px]">
            <div className="bg-burgundy-900 text-gold-200 px-5 py-3 flex items-center justify-between text-xs font-cinzel tracking-wider border-b border-gold-400/40">
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gold-400" />
                Interactive Map View
              </span>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold-300 hover:text-gold-100 underline flex items-center gap-1"
              >
                Open Direct Link <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="relative flex-1 w-full min-h-[380px] bg-stone-200">
              {!iframeLoaded && (
                <div className="absolute inset-0 flex items-center justify-center bg-stone-100 text-stone-500 font-serif text-sm">
                  <span>Loading Google Maps preview...</span>
                </div>
              )}
              <iframe
                title="Wedding Venue Google Maps Location"
                src={embedUrl}
                className="w-full h-full min-h-[400px] border-0"
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                onLoad={() => setIframeLoaded(true)}
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Lightbox for Location Polaroids */}
    <PhotoLightbox photo={activePhoto} onClose={() => setActivePhoto(null)} />
  </>
  );
};
