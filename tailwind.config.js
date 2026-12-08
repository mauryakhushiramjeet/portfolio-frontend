export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'], mono: ['JetBrains Mono', 'monospace'] },
      colors: { ink: '#0a0a0b', panel: '#111113', line: '#222226', accent: '#6366f1' },
    },
  },
  plugins: [],
}
