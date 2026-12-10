/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cream: { light: '#FDF9F5', DEFAULT: '#F7EEE9', deep: '#F0E1DB' },
        lavender: { light: '#F3EAF2', DEFAULT: '#EADBE8', deep: '#E0CBDF' },
        mauve: { light: '#E4D0E2', DEFAULT: '#D6BED8' },
        dusty: '#B995B8',
        blush: '#DFB6B2',
        plum: '#854F6C',
        grape: '#522B5B',
        ink: '#2B124C',
        night: { DEFAULT: '#1E0D36', soft: '#2B124C', raised: '#33194F' },
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Outfit', 'system-ui', 'sans-serif'],
      },
      letterSpacing: { widest2: '0.35em' },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        'float-slow': { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-14px)' } },
        'spin-slow': { to: { transform: 'rotate(360deg)' } },
      },
      animation: {
        marquee: 'marquee 46s linear infinite',
        'float-slow': 'float-slow 7s ease-in-out infinite',
        'spin-slow': 'spin-slow 24s linear infinite',
      },
    },
  },
  plugins: [],
};