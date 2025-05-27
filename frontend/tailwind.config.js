/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{html,js,ts,jsx,tsx}' // adjust according to your project structure
  ],
  theme: {
    extend: {
      colors: {
        'rabbit-red': '#ea2e03'
      }
    }
  },
  plugins: []
};
