import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#0f0f10',
          fg: '#f6f6f6',
          accent: '#c9a665',
        },
      },
    },
  },
  plugins: [],
}
export default config