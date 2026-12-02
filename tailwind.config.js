/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#04050d',
        deep: '#080b1a',
        cyan: { neon: '#22e8ff' },
        violet: { neon: '#a855ff' },
        gold: { neon: '#ffc65c' },
      },
      fontFamily: {
        display: ['Orbitron', 'sans-serif'],
        sans: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
