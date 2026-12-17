/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: '#123C32',
        charcoal: '#17211F',
        sand: '#F4EFE5',
        gold: '#C59B54',
        sage: '#E6EDE7',
      },
      fontFamily: {
        sans: ['DM Sans', 'ui-sans-serif', 'system-ui'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 20px 60px rgba(18, 60, 50, .08)',
      },
    },
  },
  plugins: [],
}
