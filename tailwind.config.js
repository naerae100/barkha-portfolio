/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream:  '#fcf6ec',
        cream2: '#f5ecdb',
        paper:  '#ffffff',
        ink: {
          DEFAULT: '#1a1612',
          dim:  '#5a544c',
          mute: '#8a8478',
          off:  '#bcb4a4',
        },
        line: {
          DEFAULT: '#e8e0cf',
          soft:    '#f0e8d6',
        },
        // Bold playful brand colors
        orange:  '#ff7a2e',
        blue:    '#1e5fc7',
        sun:     '#ffd23f',
        mint:    '#9fe5c8',
        pink:    '#ff8fab',
        plum:    '#3e2f5b',
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'system-ui', 'sans-serif'],
        serif: ['Instrument Serif', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.05em',
        'tighter-2': '-0.03em',
      },
      boxShadow: {
        chunky: '0 10px 0 -2px #1a1612',
        soft: '0 24px 60px -24px rgba(26,22,18,0.18)',
        card: '0 1px 0 0 rgba(26,22,18,0.04), 0 8px 32px -12px rgba(26,22,18,0.12)',
      },
    },
  },
  plugins: [],
}
