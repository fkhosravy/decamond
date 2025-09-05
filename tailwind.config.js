/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx,js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        iran: ['IranSans', 'ui-sans-serif', 'sans-serif'],
        sans: ['sans-serif'],
      }
    }
  },
  plugins: [],
}
