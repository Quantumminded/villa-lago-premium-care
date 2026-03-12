/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'lago-blue': '#1e3a8a',
        'silk-white': '#fafafa',
        'acqua': '#40e0d0',
        'oro': '#ffd700',
      },
      fontFamily: {
        'modern': ['Inter', 'system-ui', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
