/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        black: '#0A0A0A',
        blacksoft: '#111111',
        green: '#123C2A',
        greenlight: '#1C5A3E',
        greenaccent: '#2F7D57',
        cream: '#F5F3ED',
        white: '#FFFFFF',
        graytxt: '#777777',
        graylight: '#E8E8E3',
      },
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        serif: ['"DM Serif Display"', 'serif'],
      },
    },
  },
  plugins: [],
}
