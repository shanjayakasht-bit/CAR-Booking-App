/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0f172a', // Slate 900
          light: '#334155',
          dark: '#020617',
        },
        accent: {
          DEFAULT: '#f59e0b', // Amber 500
          light: '#fbbf24',
          dark: '#d97706',
        },
        background: {
          DEFAULT: '#ffffff',
          subtle: '#f8fafc',
        }
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
        playfair: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}
