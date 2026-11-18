/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          core: '#040711',
          panel: 'rgba(8, 14, 29, 0.78)',
          'panel-solid': '#090e1f',
          surface: 'rgba(13, 22, 45, 0.65)',
          'surface-hover': 'rgba(22, 38, 76, 0.85)',
          cyan: '#00f0ff',
          'cyan-glow': 'rgba(0, 240, 255, 0.45)',
          purple: '#a855f7',
          'purple-glow': 'rgba(168, 85, 247, 0.4)',
          pink: '#ff007f',
          'pink-glow': 'rgba(255, 0, 127, 0.35)',
          emerald: '#00ff9d',
          'emerald-glow': 'rgba(0, 255, 157, 0.4)',
          rose: '#ff3366',
          'rose-glow': 'rgba(255, 51, 102, 0.4)',
          amber: '#ffb703',
        },
      },
      fontFamily: {
        display: ['Orbitron', 'sans-serif'],
        body: ['Rajdhani', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}

