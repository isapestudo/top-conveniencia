/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "brand-purple": "#6B21A8",
        "brand-orange": "#F97316",
      },
    },
  },
  plugins: [],
}

