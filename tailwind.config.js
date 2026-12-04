/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef9f1',
          100: '#d7f1df',
          200: '#b0e3c2',
          300: '#7ccd9c',
          400: '#47b074',
          500: '#269158',
          600: '#187a46',
          700: '#14613a',
          800: '#134e31',
          900: '#10402a',
          950: '#082417',
        },
        accent: {
          50: '#fff5ed',
          100: '#ffe7d5',
          200: '#fec9aa',
          300: '#fda374',
          400: '#fb7238',
          500: '#f8551f',
          600: '#e93a0f',
          700: '#c12a0e',
          800: '#992414',
          900: '#7b2114',
        },
        cream: '#fbf7ef',
        ink: '#10241a',
      },
      fontFamily: {
        sans: ['Inter', '"Hind Siliguri"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 2px 14px -4px rgba(16,36,26,0.10)',
        card: '0 18px 40px -20px rgba(16,36,26,0.28)',
        pop: '0 24px 60px -24px rgba(16,36,26,0.45)',
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-12px) rotate(3deg)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(24px) scale(.98)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
      },
      animation: {
        floaty: 'floaty 7s ease-in-out infinite',
        'fade-up': 'fade-up .45s ease-out both',
        'slide-up': 'slide-up .3s cubic-bezier(.22,.8,.3,1) both',
      },
    },
  },
  plugins: [],
};
