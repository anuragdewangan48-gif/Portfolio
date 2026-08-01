/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html"],
  theme: {
    extend: {
      colors: {
        bg: '#0B0E14',
        panel: '#10141C',
        panel2: '#151A24',
        border: '#212836',
        muted: '#7D8AA0',
        fg: '#E6EDF3',
        signal: '#5FD787',
        link: '#58A6FF',
        warn: '#E3B341',
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [],
}
