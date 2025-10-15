/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './slides.md',
    './theme/**/*.{vue,js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'cf-orange': '#FF500A',
        'cf-orange-light': '#FF6B00',
        'cf-cream': '#FFFBF5',
        'cf-cream-dark': '#FFF8F0',
        'cf-brown': '#521000',
        'cf-brown-light': '#8B4513',
        'cf-border': '#EBD5C1',
      },
    },
  },
  plugins: [],
}
