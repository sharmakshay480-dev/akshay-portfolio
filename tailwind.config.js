/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        stage: '#08080A',
        surface: '#111115',
        subtle: 'rgba(255, 255, 255, 0.08)',
        ink: '#F4F4F5',
        muted: '#8E8E93',
        crimson: '#FF2A2A',
        caution: '#FFE600',
      },
      fontFamily: {
        arch: ['Syncopate', 'sans-serif'],
        hud: ['Orbitron', 'sans-serif'],
        poster: ['Anton', 'sans-serif'],
        editorial: ['Instrument Serif', 'serif'],
        display: ['Syne', 'sans-serif'],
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
