/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts,scss}'],
  theme: {
    extend: {
      colors: {
        dojo: {
          bg: '#090b12',
          panel: '#121624',
          gold: '#f5b82e',
          crimson: '#d9262e',
          cyan: '#00e5ff'
        }
      }
    }
  },
  plugins: []
};
