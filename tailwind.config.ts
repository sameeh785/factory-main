import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        primary: {
          DEFAULT: '#FF6B00',
          50: '#FFF3E8',
          100: '#FFE6D1',
          200: '#FFC199',
          300: '#FF9B61',
          500: '#FF5E26'
        },
        secondary: {
          DEFAULT: '#111827',
          10: '#999999',
          30: '#222222',
          40: '#9A9A9A',
          50: '#88898A',
          60: '#CACACA',
          70: '#919191',
          80: '#D9D9D9',
          90:  '#727070',
          100: '#E5E7EB',
          200: '#D1D5DB',
          300: '#393939',
          400: '#6B7280',
          500: '#4B5563',
          600: '#232323',
          700: '#B0B6BE',
          800: '#2C2D30',
          900: '#767676',
        },
        black: {
          50 : '#181818'
        }
      },
    },
  },
  plugins: [],
}
export default config 