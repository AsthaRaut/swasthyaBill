/** @type {import('tailwindcss').Config} */
// Palette: Indigo ink + soft lavender canvas + peach glow.
// Green = fair price, coral = overcharged.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F6F5FB',
        ink: '#1F2347',
        muted: '#6B6F94',
        brand: { DEFAULT: '#4F46B8', dark: '#3D3698', soft: '#ECEAFB' },
        peach: { DEFAULT: '#FFB88C', soft: '#FFF0E6' },
        fair: { DEFAULT: '#18946B', dark: '#0E6E4F', soft: '#DDF5EC' },
        over: { DEFAULT: '#E0533D', dark: '#B8341F', soft: '#FDE7E2' },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
