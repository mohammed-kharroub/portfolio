/** @type {import('tailwindcss').Config} */
// Ink ramp (night desk) + one Tangier amber accent. Design direction from an unslop pass.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          deep: '#07080d',
          page: '#0b0d14',
          card: '#11141c',
          raised: '#1a1e28',
        },
        fg: {
          DEFAULT: '#eef0f5',
          2: '#a3a9b8',
          3: '#7a8296',
        },
        line: 'rgba(238, 240, 245, 0.08)',
        amber: {
          DEFAULT: '#f2a93b',
          hover: '#f5b95e',
        },
        ok: '#4cc38a',
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}
