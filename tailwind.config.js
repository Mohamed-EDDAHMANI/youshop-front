/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'custom-white': 'rgb(var(--color-white) / <alpha-value>)',
        'custom-light': 'rgb(var(--color-light) / <alpha-value>)',
        'custom-gray': 'rgb(var(--color-gray) / <alpha-value>)',
        'custom-dark': 'rgb(var(--color-dark) / <alpha-value>)',
        'custom-black': 'rgb(var(--color-black) / <alpha-value>)',
      }
    },
  },
  plugins: [],
}
