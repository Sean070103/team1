import type { Config } from 'tailwindcss'

const config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    colors: {
      brutalist: {
        white: '#FFFFFF',
        black: '#000000',
        red: '#FF3B3F',
        'red-dark': '#E63336',
        'red-light': '#FF6B6F',
      },
    },
    extend: {
      colors: {},
      fontFamily: {
        sans: ['var(--font-geist)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
      },
      fontSize: {
        '7xl': ['5.5rem', { lineHeight: '1' }],
        '8xl': ['7rem', { lineHeight: '1' }],
        '9xl': ['9rem', { lineHeight: '1' }],
      },
      spacing: {
        '18': '4.5rem',
        '20': '5rem',
      },
      borderWidth: {
        '3': '3px',
        '4': '4px',
        '6': '6px',
      },
      fontWeight: {
        '900': '900',
      },
    },
  },
  plugins: [],
} satisfies Config

export default config
