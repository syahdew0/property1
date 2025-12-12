/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: '#1D4ED8',
        secondary: '#F59E0B',
        'brand-dark': '#0F172A',
        'brand-muted': '#94A3B8',
      },
    },
  },
  plugins: [],
};
