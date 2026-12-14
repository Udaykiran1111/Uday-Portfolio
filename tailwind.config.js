/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", 
  ],
  theme: {
    extend: {
      colors: {
        ferrariRed: '#E32219',
        offWhite: '#F7F7F7',
        darkInk: '#111111',
        red: '#E32219',
        navy: '#050a1f',
        paper: '#F2F2F2',
      },
      fontFamily: {
        heading: ['"Bebas Neue"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        display: ['Antonio', '"Bebas Neue"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}