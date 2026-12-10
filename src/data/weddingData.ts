/**
 * Central Configuration for the Wedding Invitation Website
 * Auspicious Nikah Ceremony of Faizal & Fathima (Groom first, Bride second)
 */

export interface EventDetail {
  id: string;
  title: string;
  arabicTitle?: string;
  date: string;
  time: string;
  isoDateTime: string;
  venue: string;
  hallName?: string;
  address: string;
  description: string;
  iconType: 'nikah' | 'celebration';
  dressCode?: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'Couple' | 'Nikah' | 'Ceremony' | 'Moments';
  image: string;
  alt: string;
  caption: string;
}

export interface WeddingConfig {
  couple: {
    groom: {
      name: string;
      arabicName: string;
      fullName: string;
      parents?: string;
      title: string;
      photo?: string;
      bio?: string;
    };
    bride: {
      name: string;
      arabicName: string;
      fullName: string;
      parents?: string;
      title: string;
      photo?: string;
      bio?: string;
    };
    couplePhoto: string;
    monogram: string;
  };
  invitationWording: {
    bismillah: string;
    bismillahTranslation: string;
    quranicVerse: string;
    quranicVerseReference: string;
    quranicVerseTranslation: string;
    openingLine: string;
    hostAnnouncement: string;
    closingDua: string;
    closingDuaTranslation: string;
    familyGreeting: string;
  };
  weddingDate: {
    targetIso: string;
    displayDate: string;
    hijriDate: string;
    dayOfWeek: string;
  };
  events: EventDetail[];
  venue: {
    name: string;
    hall: string;
    fullAddress: string;
    city: string;
    mapsUrl: string; // Direct Google Maps location link
    mapEmbedQuery: string;
    contactPhone?: string;
  };
  gallery: GalleryPhoto[];
  rsvp: {
    deadline: string;
    contactPersons: {
      name: string;
      relationship: string;
      phone: string;
    }[];
    allowPlusGuests: boolean;
    maxGuestsPerSubmission: number;
  };
  meta: {
    title: string;
    description: string;
    musicTitle: string;
  };
}

export const weddingData: WeddingConfig = {
  couple: {
    groom: {
      name: "Faizal",
      arabicName: "فَيْصَل",
      fullName: "Faizal",
      parents: "Son of the Family",
      title: "The Groom",
      photo: "/images/groom.jpg",
      bio: "Stepping forward in faith, devotion, and love to build a home grounded in Islamic values."
    },
    bride: {
      name: "Fathima",
      arabicName: "فَاطِمَة",
      fullName: "Fathima",
      parents: "Daughter of the Family",
      title: "The Bride",
      photo: "/images/bride.jpg",
      bio: "May Allah bestow His infinite grace, barakah, and eternal happiness upon her new journey."
    },
    couplePhoto: "/images/couple.jpg",
    monogram: "F & F"
  },

  invitationWording: {
    bismillah: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    bismillahTranslation: "In the Name of Allah, the Most Beneficent, the Most Merciful",
    quranicVerse: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
    quranicVerseReference: "Surah Ar-Rum (30:21)",
    quranicVerseTranslation: "And among His signs is that He created for you mates from among yourselves, that you may dwell in tranquility with them, and He has put love and mercy between your hearts.",
    openingLine: "Together with their beloved families",
    hostAnnouncement: "cordially invite you and your family to grace the sacred and auspicious occasion of the Nikah ceremony uniting their beloved son & daughter",
    closingDua: "بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
    closingDuaTranslation: "May Allah bless you and shower His blessings upon you and unite you both in goodness and harmony.",
    familyGreeting: "Warmly invited by Mohammed Anas & Family"
  },

  weddingDate: {
    targetIso: "2026-12-30T10:30:00+05:30",
    displayDate: "Wednesday, 30th December 2026",
    hijriDate: "20 Jumada al-Thani 1448 AH",
    dayOfWeek: "Wednesday"
  },

  events: [
    {
      id: "nikah-ceremony",
      title: "Auspicious Nikah Ceremony",
      arabicTitle: "عَقْدُ النِّكَاح",
      date: "Wednesday, 30th December 2026",
      time: "10:30 AM onwards",
      isoDateTime: "2026-12-30T10:30:00+05:30",
      venue: "Muhammed Nainar Jumma Pallivasal",
      hallName: "Main Mosque & Hall",
      address: "Muhammed Nainar Jumma Pallivasal, Mudaliyarpatti",
      description: "The solemn and sacred Nikah ceremony followed by Khutbah al-Nikah and traditional Dua for the newlyweds.",
      iconType: "nikah",
      dressCode: "Traditional / Modest Formal Attire"
    }
  ],

  venue: {
    name: "Muhammed Nainar Jumma Pallivasal",
    hall: "Jumma Pallivasal Main Hall",
    fullAddress: "Muhammed Nainar Jumma Pallivasal, Mudaliyarpatti",
    city: "Mudaliyarpatti",
    mapsUrl: "https://maps.app.goo.gl/iisqWh1SnviZx5Ni9",
    mapEmbedQuery: "Muhammed+Nainar+Jumma+Pallivasal+Mudaliyarpatti",
    contactPhone: "+91 98450 12345"
  },

  gallery: [],

  rsvp: {
    deadline: "20th December 2026",
    contactPersons: [
      {
        name: "Mohammed Anas",
        relationship: "Family Host",
        phone: "+91 98765 43210"
      }
    ],
    allowPlusGuests: true,
    maxGuestsPerSubmission: 10
  },

  meta: {
    title: "The Auspicious Nikah of Faizal & Fathima | Royal Wedding Invitation",
    description: "In the Name of Allah, the Most Beneficent, the Most Merciful. You are cordially invited to celebrate the Nikah of Faizal & Fathima on Wednesday, 30th December 2026 at Muhammed Nainar Jumma Pallivasal, Mudaliyarpatti.",
    musicTitle: "Melody of Rahmah (Ambient Instrumental)"
  }
};
