/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"] ,
  theme: {
    extend: {
      colors: {
        azul: '#10417b',
        celeste: '#2dbecb',
        coral: '#e77c5e'
      }
    }
  },
  plugins: []
}
