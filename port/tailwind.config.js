/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      bordercolor:{
        'primary': 'rgb(85 81 227)',
        
      }
    },

    fontFamily:{
      'hero-font': 'Courgette'
    }
  },
  plugins: [],
}

