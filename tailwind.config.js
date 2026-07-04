/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9f9',
          100: '#dcf3f2',
          200: '#b8e8e6',
          300: '#8dd4d1',
          400: '#7accc8',
          500: '#70c5c5',
          600: '#5cb8b2',
          700: '#449a96',
          800: '#357b78',
          900: '#2a6260',
        },
        secondary: {
          50: '#f0f7f7',
          100: '#dceeed',
          200: '#b8ddd9',
          300: '#8cc5c0',
          400: '#6ab3ad',
          500: '#52a19a',
          600: '#448880',
          700: '#386e68',
          800: '#305955',
          900: '#2a4a47',
        }
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
      }
    },
  },
  plugins: [],
};