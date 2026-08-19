/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#00d1ff',
          dim: '#4cd6ff',
          dark: '#00677f',
        },
        secondary: {
          DEFAULT: '#1a1b26',
          light: '#c6c5d4',
          container: '#484855',
        },
        accent: {
          DEFAULT: '#ffb800',
          light: '#ffd690',
        },
        background: '#0a0b10',
        surface: {
          DEFAULT: '#121318',
          bright: '#38393f',
          container: '#1e1f25',
          low: '#1a1b21',
          lowest: '#0d0e13',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Geist', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
