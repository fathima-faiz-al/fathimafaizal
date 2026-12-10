import React, { useState, useEffect } from 'react';
import { Menu, X, Heart, MapPin, Calendar, Clock, Navigation, ExternalLink } from 'lucide-react';
import { weddingData } from '../data/weddingData';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero', icon: Heart },
    { name: 'Countdown', href: '#countdown', icon: Clock },
    { name: 'Nikah Ceremony', href: '#events', icon: Calendar },
    { name: 'Location & Map', href: '#location', icon: MapPin },
  ];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-gold-300/80 py-2 sm:py-2.5'
          : 'bg-gradient-to-b from-[#FAF6F0]/95 via-[#FAF6F0]/80 to-transparent py-3'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Monogram Brand */}
        <a
          href="#hero"
          className="flex items-center gap-2 group cursor-pointer"
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-burgundy-900 border border-gold-400 flex items-center justify-center shadow-gold-sm group-hover:border-gold-300 transition-colors">
            <span className="font-cinzel text-gold-200 text-xs font-bold tracking-wider">
              {weddingData.couple.monogram}
            </span>
          </div>
          <div>
            <span className="font-cinzel text-burgundy-950 text-xs sm:text-sm font-bold tracking-wider block">
              {weddingData.couple.groom.name} & {weddingData.couple.bride.name}
            </span>
            <span className="text-[9px] sm:text-[10px] text-gold-800 font-serif tracking-widest block uppercase font-medium">
              Nikah Ceremony
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-cinzel text-xs uppercase tracking-widest text-stone-700 hover:text-burgundy-900 font-medium transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-burgundy-800 hover:after:w-full after:transition-all after:duration-300"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Button & Mobile Menu Toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Direct Google Maps Location Link */}
          <a
            href={weddingData.venue.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 justify-center px-3.5 sm:px-4 py-1.5 text-[11px] sm:text-xs font-cinzel font-bold tracking-wider text-white bg-burgundy-900 hover:bg-burgundy-950 rounded-full shadow-sm hover:shadow transition-all hover:scale-105 cursor-pointer border border-gold-400"
          >
            <Navigation className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-gold-300" />
            <span>MAP LOCATION</span>
            <ExternalLink className="w-3 h-3 text-gold-300 hidden sm:inline" />
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            id="mobile-nav-toggle"
            aria-label="Toggle mobile menu"
            className="md:hidden p-1.5 rounded-lg text-burgundy-950 hover:bg-gold-100 focus:outline-none cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/98 backdrop-blur-xl border-b border-gold-300 px-5 py-5 transition-all duration-300 shadow-xl">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="flex items-center gap-3 font-cinzel text-xs text-stone-800 hover:text-burgundy-900 py-2 border-b border-stone-100 font-semibold"
                >
                  <Icon className="w-4 h-4 text-burgundy-700" />
                  <span className="tracking-widest uppercase">{link.name}</span>
                </a>
              );
            })}
            <a
              href={weddingData.venue.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleLinkClick}
              className="mt-2 text-center py-2.5 text-xs font-cinzel font-bold tracking-widest text-white bg-burgundy-900 rounded-full shadow-md flex items-center justify-center gap-2 border border-gold-400"
            >
              <Navigation className="w-3.5 h-3.5 text-gold-300" />
              <span>DIRECT GOOGLE MAPS LINK</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
