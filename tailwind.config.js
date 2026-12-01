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
        // Buy The Dip brand palette (Deep Navy, Brand Green, Brand Red, Muted Gold, Slate Grey, Soft White).
        navy: {
          DEFAULT: '#101C2C', // Deep Navy (brand): trust bands, cards on light
          950: '#101C2C', // Deep Navy (brand): page background on dark pages
          900: '#142236', // alternate dark band
          850: '#1A2A40', // raised surface on navy
          800: '#22344D', // hover / active surface
          700: '#2E425E', // hairlines on dark
        },
        sea: {
          DEFAULT: '#03CE60', // Brand Green: primary buttons (use navy text on it)
          light: '#3DE58A', // green text on dark
          dark: '#02AE51',
          deep: '#037A3A', // green text on soft white (AA)
        },
        dip: '#D6A84F', // Muted Gold: premium highlights
        gold: { DEFAULT: '#D6A84F', light: '#E6C27E', deep: '#8A6420' },
        down: '#FF0307', // Brand Red: market movement, the "dip"
        slate: { DEFAULT: '#64748B' }, // Slate Grey: secondary information
        line: '#E2E7EA', // hairlines on Soft White
        soft: '#F4F6F5', // Soft White: light sections
        graylight: '#F4F6F5',
        ink: {
          muted: '#AAB6C6', // secondary text on navy (AA)
          subtle: '#7F8DA2',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        block: '1.5rem', // brand swatch radius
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
