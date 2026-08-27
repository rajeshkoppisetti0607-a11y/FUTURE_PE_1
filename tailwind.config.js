/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0a0806',
          900: '#120e0a',
          800: '#1c1610',
          700: '#2a2118',
          600: '#3a2e22',
        },
        gold: {
          50: '#fbf6ec',
          100: '#f5e9cf',
          200: '#ecd6a3',
          300: '#e0bd6f',
          400: '#d4a649',
          500: '#c08e2e',
          600: '#a6731f',
          700: '#855a18',
          800: '#6b4818',
          900: '#523a18',
        },
        rose: {
          50: '#fdf5f3',
          100: '#fae8e4',
          200: '#f5d3cb',
          300: '#eeb3a6',
          400: '#e28d7c',
          500: '#d06c58',
          600: '#b8543e',
        },
        ivory: '#f8f1e4',
        cream: '#f1e7d4',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Jost"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-out forwards',
        'fade-up': 'fadeUp 0.8s ease-out forwards',
        'shimmer': 'shimmer 3s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.05)' },
        },
      },
    },
  },
  plugins: [],
};
