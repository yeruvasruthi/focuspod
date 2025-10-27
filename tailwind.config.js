/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bgDark: '#0f172a',
        bgLight: '#f8fafc',
        accent: '#6366f1'
      },
      boxShadow: {
        card: '0 20px 40px -10px rgba(0,0,0,0.4)'
      },
      borderRadius: {
        '2xl': '1.25rem'
      }
    },
  },
  darkMode: 'class',
  plugins: [],
}
