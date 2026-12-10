import React, { useState } from 'react';
import { weddingData, type EventDetail } from '../data/weddingData';
import { GoldDivider, CornerFlourish } from './IslamicOrnament';
import { downloadIcsFile, getGoogleCalendarUrl } from '../utils/calendar';
import { PolaroidBackground, type PolaroidPhoto } from './PolaroidBackground';
import { PhotoLightbox } from './PhotoLightbox';
import { Calendar, Clock, MapPin, Download, ExternalLink, Sparkles, Check } from 'lucide-react';

export const EventDetails: React.FC = () => {
  const [downloadedEventId, setDownloadedEventId] = useState<string | null>(null);
  const [activePhoto, setActivePhoto] = useState<PolaroidPhoto | null>(null);

  const handleDownloadIcs = (event: EventDetail) => {
    downloadIcsFile(event);
    setDownloadedEventId(event.id);
    setTimeout(() => {
      setDownloadedEventId(null);
    }, 2500);
  };

  return (
    <>
      <section
        id="events"
        className="relative py-16 sm:py-20 px-3 sm:px-6 lg:px-8 bg-ivory-50 text-stone-800 overflow-hidden"
      >
        <CornerFlourish position="top-left" className="absolute top-6 left-6 w-16 h-16 sm:w-20 sm:h-20 text-gold-500/40 pointer-events-none" />
        <CornerFlourish position="top-right" className="absolute top-6 right-6 w-16 h-16 sm:w-20 sm:h-20 text-gold-500/40 pointer-events-none" />

        {/* Hanging Polaroids for Events Section */}
        <PolaroidBackground section="events" onSelectPhoto={(p) => setActivePhoto(p)} />

        <div className="relative z-10 max-w-4xl mx-auto">
          {/* Section Heading */}
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
            <p className="text-[11px] sm:text-xs font-cinzel tracking-[0.25em] text-burgundy-800 uppercase font-semibold">
              Sacred Occasion Schedule
            </p>
            <h2 className="font-cinzel text-2xl sm:text-4xl lg:text-5xl font-bold text-burgundy-950 mt-1">
              Nikah Ceremony
            </h2>
            <p className="font-amiri text-lg sm:text-xl text-gold-700 mt-0.5">
              مَرَاسِمُ عَقْدِ النِّكَاحِ المَيْمُون
            </p>
            <GoldDivider className="my-3 sm:my-4" />
            <p className="font-serif italic text-xs sm:text-sm text-stone-600">
              Please grace us with your esteemed presence and heartfelt Duas as we celebrate the sacred Nikah.
            </p>
          </div>

          {/* Event Card (Centered & Elegantly Styled) */}
          <div className="max-w-2xl mx-auto">
            {weddingData.events.map((event) => (
              <div
                key={event.id}
                className="group relative rounded-3xl bg-white p-5 sm:p-10 shadow-2xl border-2 border-gold-400 hover:border-gold-500 transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between"
              >
                {/* Card Header Top Badge */}
                <div>
                  <div className="flex items-center justify-between border-b border-gold-200/80 pb-3 mb-5">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-burgundy-50 border border-burgundy-200 text-burgundy-800">
                      <Sparkles className="w-3.5 h-3.5 text-gold-600" />
                      <span className="text-[11px] sm:text-xs font-cinzel font-semibold tracking-wider uppercase">
                        Sacred Ceremony
                      </span>
                    </div>
                    {event.arabicTitle && (
                      <span className="font-amiri text-xl sm:text-2xl font-bold text-gold-700">
                        {event.arabicTitle}
                      </span>
                    )}
                  </div>

                  {/* Event Title */}
                  <h3 className="font-cinzel text-xl sm:text-3xl font-bold text-burgundy-950 mb-5 text-center sm:text-left">
                    {event.title}
                  </h3>

                  {/* Event Schedule Details */}
                  <div className="space-y-3.5 text-xs sm:text-sm font-serif text-stone-700 mb-6 bg-ivory-50/80 p-4 sm:p-5 rounded-2xl border border-gold-200">
                    <div className="flex items-start gap-3">
                      <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-burgundy-700 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-stone-900 block font-cinzel text-[11px] tracking-wider uppercase">
                          Date:
                        </span>
                        <span className="text-sm sm:text-base font-semibold text-burgundy-950">{event.date}</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-burgundy-700 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-stone-900 block font-cinzel text-[11px] tracking-wider uppercase">
                          Time:
                        </span>
                        <span className="text-sm sm:text-base font-semibold text-burgundy-950">{event.time}</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-burgundy-700 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-stone-900 block font-cinzel text-[11px] tracking-wider uppercase">
                          Venue & Hall:
                        </span>
                        <span className="font-semibold text-burgundy-950 block text-sm sm:text-base">{event.venue}</span>
                        {event.hallName && (
                          <span className="text-gold-700 font-medium block text-xs">{event.hallName}</span>
                        )}
                        <span className="text-xs text-stone-600 block mt-0.5">{event.address}</span>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="font-serif italic text-xs sm:text-sm text-stone-600 bg-white p-3.5 rounded-xl border border-gold-200/60 mb-5 text-center">
                    "{event.description}"
                  </p>

                  {event.dressCode && (
                    <div className="text-xs font-serif text-stone-500 mb-5 text-center">
                      <span className="font-cinzel font-semibold text-stone-700">Suggested Attire: </span>
                      {event.dressCode}
                    </div>
                  )}
                </div>

                {/* Action Buttons: Add to Calendar */}
                <div className="pt-3 border-t border-gold-200/80 flex flex-col sm:flex-row gap-2.5">
                  {/* Download .ICS Calendar File */}
                  <button
                    onClick={() => handleDownloadIcs(event)}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-burgundy-900 hover:bg-burgundy-950 text-gold-200 font-cinzel text-xs font-semibold tracking-wider transition-all cursor-pointer shadow-sm hover:shadow"
                  >
                    {downloadedEventId === event.id ? (
                      <>
                        <Check className="w-4 h-4 text-green-400" />
                        <span>Calendar Added!</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4 text-gold-400" />
                        <span>Add to Calendar (.ICS)</span>
                      </>
                    )}
                  </button>

                  {/* Google Calendar Direct Link */}
                  <a
                    href={getGoogleCalendarUrl(event)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full bg-gold-100 hover:bg-gold-200 text-burgundy-900 border border-gold-300 font-cinzel text-xs font-semibold tracking-wider transition-all cursor-pointer text-center"
                  >
                    <ExternalLink className="w-4 h-4 text-burgundy-800" />
                    <span>Google Calendar</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox for Events Polaroid */}
      <PhotoLightbox photo={activePhoto} onClose={() => setActivePhoto(null)} />
    </>
  );
};
