import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#0B1B2E', 2: '#142640', 3: '#1E3556', edge: '#081320' },
        gold: { DEFAULT: '#C9A24A', soft: '#D9B86A', deep: '#A7843A' },
        cream: '#F5EEDC',
        paper: { DEFAULT: '#FAF7F0', edge: '#EDE5CF' },
        ink: { DEFAULT: '#0B1B2E', soft: '#3A4859', muted: '#7A8595', faint: '#B6BCC7' },
        nile: '#2E7AAE',
        success: '#3FA66A',
        danger: '#C9544A',
        warn: '#D9933A',
      },
      fontFamily: {
        display: ['Instrument Serif', 'Georgia', 'serif'],
        sans: ['Geist', 'system-ui', 'sans-serif'],
        mono: ['Geist Mono', 'ui-monospace', 'monospace'],
        ar: ['Noto Naskh Arabic', 'serif'],
      },
      borderRadius: { card: '18px', xl2: '22px' },
    },
  },
}
export default config
