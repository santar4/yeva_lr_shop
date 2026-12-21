/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './catalog/templates/**/*.html',
    './catalog/static/js/**/*.js',
  ],
  theme: {
    extend: {
      colors: {
        ivory: '#F8F5F0',
        parchment: '#F1EAE0',
        sand: '#E9E0D2',
        sage: '#DCE3D8',
        'soft-sage': '#D6DED3',
        'dusty-blush': '#E6D5D1',
        'muted-rose': '#E9D7D5',
        charcoal: '#171815',
        olive: '#3A3F37',
        forest: '#263A2E',
        'deep-plum': '#221B1E',
        champagne: '#D1B68E',
        hairline: '#D6CFC2',
        terracotta: '#9E3D33',
        moss: '#244D38',
        burgundy: {
          DEFAULT: '#7F3D42',
          hover: '#662D32',
          soft: '#F2E3E4',
        },
      },
      fontFamily: {
        display: ['"DisplayAmp"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Manrope"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      fontVariantNumeric: {
        tabular: 'tabular-nums',
      },
    },
  },
  plugins: [],
};
