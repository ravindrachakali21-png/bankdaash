/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      screens: {
        'xl': '1440px',
      },
      minHeight: {
        'page': '1319px',
      }
    },
  },
  plugins: [],
}