/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-black': '#242024',
        'brand-red': '#BF0000',
        'brand-gray': '#DDDDDD',
        'brand-white': '#F9F9F9',
      },
      fontFamily: {
        'bank-gothic': ['"Bank Gothic Light BT"', 'BankGothic', 'sans-serif'],
        'cairo': ['Cairo', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
