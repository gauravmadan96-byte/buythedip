/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}', './lib/**/*.{js,ts,jsx,tsx}'],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1rem', sm: '1.5rem', lg: '2rem' },
      screens: { '2xl': '1200px' },
    },
    extend: {
      colors: {
        // Brand palette — `bg-navy`, `text-sea`, `border-sea/20` keep working as before.
        navy: {
          DEFAULT: '#0b1a38', // raised surfaces
          950: '#050c1d', // page background
          900: '#081330', // alternate section background
          800: '#11234b', // hover / active surface
          700: '#1c2f57', // hairlines on dark
        },
        sea: {
          DEFAULT: '#1fb27a', // brand green: buttons, positive moves
          light: '#5ee3a8', // green text and chart highlights on dark
          dark: '#178a5f',
        },
        dip: '#f2b84b', // amber: the dip, warnings, annotations
        down: '#f06470', // falling prices
        graylight: '#f5f5f5',
        ink: {
          muted: '#a9b4c8', // secondary text on navy (AA contrast)
          subtle: '#7d8aa3',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        prose: '68ch',
      },
      keyframes: {
        'page-in': { from: { opacity: '0', transform: 'translateY(6px)' }, to: { opacity: '1', transform: 'none' } },
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        'fade-in': { from: { opacity: '0' }, to: { opacity: '1' } },
        'pop-in': { from: { opacity: '0', transform: 'translateY(8px) scale(.97)' }, to: { opacity: '1', transform: 'none' } },
      },
      animation: {
        'page-in': 'page-in .32s cubic-bezier(.2,.7,.2,1) both',
        marquee: 'marquee 60s linear infinite',
        'fade-in': 'fade-in .4s ease both',
        'pop-in': 'pop-in .5s cubic-bezier(.2,.7,.2,1) both',
      },
    },
  },
  plugins: [],
};
