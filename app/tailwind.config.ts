export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#A16207',
          50: '#f7f2eb',
          100: '#f0e6d7',
          200: '#e1cdb0',
          700: '#714505',
        },
        paper: '#f8fafc',
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        target: ['var(--font-target)'],
      },
    },
  },
  plugins: [],
};
