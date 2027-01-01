/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        stage: '#050507',
        surface: '#0C0C10',
        subtle: 'rgba(255, 255, 255, 0.08)',
        ink: '#F2EFE9',
        muted: '#8E8E93',
        crimson: '#FF2A2A',
        tungsten: '#D9A441',
      },
      fontFamily: {
        arch: ['Syncopate', 'sans-serif'],
        poster: ['Anton', 'sans-serif'],
        editorial: ['Instrument Serif', 'serif'],
        sans: ['Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'crimson-glow': '0 0 40px rgba(255, 42, 42, 0.35)',
      },
    },
  },
  plugins: [],
};
