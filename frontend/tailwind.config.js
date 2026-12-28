/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        'gov-brown': '#0A6E8A',
        'gov-brown-dark': '#075267',
        'gov-olive': '#1488A6',
        'gov-beige': '#EAF4F7',
        'gov-sand': '#D5E9EF',
        'gov-cream': '#F4FAFC',
        'gov-ivory': '#FFFFFF',
        'gov-yellow': '#E0F2FE',
        'gov-text': '#1E293B',
        'gov-border': '#B6D4DE',
        'val-blue': '#0284C7',
      },
      fontFamily: {
        sans: ['Inter', '"Noto Sans Sinhala"', '"Noto Sans Tamil"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};