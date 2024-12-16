/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primaryBg: '#f8f8f9',
        secondaryBg: '#ffffff',
        primary: '#145da0',
        primaryHover: '#0e4578',
        accent: '#e98962',
        accentHover: '#d9754f',
      },
      fontFamily: {
        montserrat: ['Montserrat', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
