export interface PolaroidPhoto {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  arabic?: string;
  defaultRotation?: string;
  alt?: string;
  washiTapeColor?: string;
  animationClass?: string;
}

export const REAL_WEDDING_PHOTOS: PolaroidPhoto[] = [
  {
    id: 'couple-portrait',
    src: '/images/polaroids/couple-portrait.jpg',
    title: 'Faizal & Fathima',
    subtitle: 'Two souls united in Barakah',
    arabic: 'فَيْصَل وَ فَاطِمَة',
    defaultRotation: '-rotate-2',
    alt: 'Faizal and Fathima couple portrait',
    animationClass: 'animate-scrapbook-1',
  },
  {
    id: 'bride-portrait',
    src: '/images/polaroids/bride-portrait.jpg',
    title: 'The Radiant Bride',
    subtitle: 'Adorned in grace & modesty',
    arabic: 'العَرُوسُ فَاطِمَة',
    defaultRotation: 'rotate-2',
    alt: 'Fathima radiant bride portrait',
    animationClass: 'animate-scrapbook-2',
  },
  {
    id: 'couple-walking',
    src: '/images/polaroids/couple-walking.jpg',
    title: 'Blessed Journey',
    subtitle: 'Hand in hand towards Jannah',
    arabic: 'رِحْلَةُ العُمْر',
    defaultRotation: '-rotate-1',
    alt: 'Faizal and Fathima walking together',
    animationClass: 'animate-scrapbook-3',
  },
  {
    id: 'couple-together',
    src: '/images/polaroids/couple-together.jpg',
    title: 'United in Faith',
    subtitle: 'Bound by love & mercy',
    arabic: 'مَوَدَّةٌ وَرَحْمَة',
    defaultRotation: 'rotate-3',
    alt: 'Faizal and Fathima standing together',
    animationClass: 'animate-scrapbook-4',
  },
  {
    id: 'hands-detail',
    src: '/images/polaroids/hands-detail.jpg',
    title: 'Sacred Vows',
    subtitle: 'Henna, rings & eternal prayers',
    arabic: 'مِيثَاقًا غَلِيظًا',
    defaultRotation: '-rotate-2',
    alt: 'Wedding rings, henna and hands detail',
    animationClass: 'animate-scrapbook-5',
  },
];
