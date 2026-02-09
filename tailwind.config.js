/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
    "./App.tsx",
    "./index.tsx"
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          bg: '#0F172A',
          DEFAULT: '#3B82F6',
          fg: '#F8FAFC'
        },
        secondary: {
          bg: '#1E293B',
          fg: '#94A3B8'
        },
        luxury: {
          DEFAULT: '#D4AF37',
          dim: '#B4941F'
        }
      },
      fontFamily: {
        sans: ['Inter', 'Almarai', 'sans-serif'],
        heading: ['Orbitron', 'Tajawal', 'sans-serif'],
      }
    },
  },
  plugins: [],
}