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
        // Palette 2: Navy + Teal + Grays + Amber CTAs
        navy: {
          DEFAULT: '#1E3A5F',
          dark: '#152A45',
          light: '#2A4A73',
        },
        teal: {
          DEFAULT: '#008080',
          50: '#e0f7fa',
          100: '#b2ebf2',
          200: '#80deea',
          300: '#4dd0e1',
          dark: '#006666',
        },
        charcoal: {
          DEFAULT: '#2D3748',
          light: '#4A5568',
          muted: '#718096',
        },
        slate: {
          50: '#F7FAFC',
          100: '#EDF2F7',
          200: '#E2E8F0',
        },
        amber: {
          DEFAULT: '#C4841D',
          light: '#FFF8E8',
          dark: '#A06B15',
        },
      },
      fontFamily: {
        heading: ['Newsreader', 'Georgia', 'serif'],
        body: ['Source Sans Pro', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
export default config
