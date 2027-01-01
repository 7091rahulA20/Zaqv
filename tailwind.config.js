/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        hand: ['Caveat', 'cursive'],
      },
      colors: {
        ivory: '#F8F1DF',
        cream: '#FFFDF6',
        forest: '#063D2D',
        deepgreen: '#082F25',
        mustard: '#F5B629',
        ink: '#17251F',
        muted: '#69675C',
        beige: '#DCD2B9',
      },
      boxShadow: {
        card: '0 6px 24px rgba(8, 47, 37, 0.05)',
        'card-hover': '0 14px 32px rgba(8, 47, 37, 0.10)',
        stats: '0 4px 20px rgba(8, 47, 37, 0.04)',
      },
    },
  },
  plugins: [],
}
