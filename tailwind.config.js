import typography from '@tailwindcss/typography'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: '#00b4d8',
        brandDark: '#0077b6',
        dark: '#0a0a0f',
        card: '#111118',
        cardHover: '#1a1a24',
        border: '#ffffff10',
        muted: '#6b7280',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Fira Code', 'monospace'],
      },
      backgroundImage: {
        'grid-fade': 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
        'hero-glow': 'radial-gradient(circle at top right, rgba(0,180,216,0.22), transparent 30%)',
      },
      backgroundSize: {
        grid: '72px 72px',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(255,255,255,0.04), 0 18px 60px rgba(0,0,0,0.35)',
      },
    },
  },
  plugins: [typography],
}
