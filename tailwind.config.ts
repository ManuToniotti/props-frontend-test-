import type { Config } from 'tailwindcss'
import { heroui } from '@heroui/theme'

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{ts,tsx,js,jsx}',
    './node_modules/@heroui/theme/dist/**/*.{js,mjs,ts,tsx,jsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Merriweather', 'serif'],
      },
      colors: {
        moss: {
          50: '#f3f6ed',
          100: '#e3edd6',
          200: '#c7dcb0',
          300: '#a6c686',
          400: '#82b35c',
          500: '#639442',
          600: '#4c7334',
          700: '#3c5b2c',
          800: '#2c4222',
          900: '#1c2917',
        },
        dusk: {
          50: '#f3f5f9',
          100: '#dfe5f2',
          200: '#c0cfe6',
          300: '#97afd3',
          400: '#6a89bc',
          500: '#4a689f',
          600: '#3a5285',
          700: '#30436d',
          800: '#273556',
          900: '#1c253c',
        },
        clay: '#ebe5db',
        ink: '#0f172a',
      },
      boxShadow: {
        card: '0 20px 60px rgba(16, 24, 40, 0.08)',
        soft: '0 10px 30px rgba(33, 56, 86, 0.14)',
      },
    },
  },
  plugins: [heroui()],
}

export default config
