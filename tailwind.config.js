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
          DEFAULT: '#0a1f44',
          950: '#050f24', // page background
          900: '#08183a', // alternate section background
          800: '#0f2a5a', // raised card hover
          700: '#1a3a70', // borders on dark
        },
        sea: {
          DEFAULT: '#1b9c6b',
          light: '#34c38f', // green text on dark (better contrast)
          dark: '#157a54',
        },
        graylight: '#f5f5f5',
        ink: {
          muted: '#a9b4c8', // secondary text on navy (AA contrast)
          subtle: '#7d8aa3',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        prose: '68ch',
      },
    },
  },
  plugins: [],
};
