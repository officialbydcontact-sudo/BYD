/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      colors: {
        byd: {
          red: '#c8102e',
          dark: '#1a1a1a',
          gray: '#2d2d2d',
        },
      },
    },
  },
  plugins: [],
}
