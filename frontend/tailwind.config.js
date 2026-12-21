/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: '#0B2D5B',
        'navy-dark': '#071E3D',
        maroon: '#7A1C2E',
        'maroon-dark': '#5D1422',
        gold: '#D4A017',
        'gold-light': '#F3E3B3',
        surface: '#F4F6F9',
      },
      fontFamily: {
        sans: ['Inter', '"Noto Sans Sinhala"', '"Noto Sans Tamil"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};