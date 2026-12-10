/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        burgundy: {
          50: '#FDF2F4',
          100: '#FBE6E9',
          200: '#F5CBD1',
          300: '#EAA5AF',
          400: '#DC7282',
          500: '#A72437',
          600: '#871627',
          700: '#6B0F1D',
          800: '#4D0913',
          900: '#36050C',
          950: '#1F0307',
        },
        gold: {
          50: '#FCFBF5',
          100: '#F8F4E6',
          200: '#F0E5BE',
          300: '#E5D291',
          400: '#D4AF37', // classic metallic gold
          500: '#C5A059', // antique gold
          600: '#A88334',
          700: '#856424',
          800: '#664C1B',
          900: '#493613',
          950: '#2C1F08',
        },
        ivory: {
          50: '#FFFDF9',
          100: '#FDFBF7',
          200: '#F7F2EB',
          300: '#EFE6D9',
          400: '#E4D5BF',
          500: '#D2BFA4',
        }
      },
      fontFamily: {
        cinzel: ['Cinzel', 'serif'],
        cormorant: ['Cormorant Garamond', 'serif'],
        playfair: ['Playfair Display', 'serif'],
        amiri: ['Amiri', 'serif'],
        script: ['Great Vibes', 'cursive'],
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'gold-sm': '0 2px 8px -2px rgba(212, 175, 55, 0.25)',
        'gold-md': '0 4px 16px -2px rgba(212, 175, 55, 0.35)',
        'gold-lg': '0 10px 25px -3px rgba(212, 175, 55, 0.45)',
        'gold-glow': '0 0 25px rgba(212, 175, 55, 0.5)',
        'burgundy-lg': '0 12px 30px -4px rgba(54, 5, 12, 0.55)',
        'wax-seal': '0 8px 24px rgba(77, 9, 19, 0.55), inset 0 2px 4px rgba(255, 255, 255, 0.25)',
      },
      animation: {
        'float-slow': 'float 7s ease-in-out infinite',
        'float-reverse': 'floatReverse 8s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s infinite linear',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-12px) rotate(3deg)' },
        },
        floatReverse: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(12px) rotate(-3deg)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.03)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
}
