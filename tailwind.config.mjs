/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f2f8f8',
          100: '#dceceb',
          200: '#bad9d8',
          300: '#8cbebd',
          400: '#5f9e9f',
          500: '#458385',
          600: '#36696c',
          700: '#2f5558',
          800: '#2a4649',
          900: '#263c3f',
          950: '#132325'
        },
        sand: '#f6f3ee',
        ink: '#182325'
      },
      fontFamily: {
        sans: ['"Source Sans 3"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"DM Serif Display"', 'Georgia', 'serif']
      },
      boxShadow: {
        soft: '0 10px 40px rgba(24, 35, 37, 0.08)'
      }
    }
  },
  plugins: []
};
