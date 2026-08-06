/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: '#0a0d14',
          card: '#121824',
          border: '#1e293b',
          neonGreen: '#10b981',
          neonCyan: '#06b6d4',
          neonRed: '#ef4444',
          neonYellow: '#f59e0b',
          neonPurple: '#8b5cf6',
          darkBg: '#05070a',
          darkCard: '#0f172a'
        }
      },
      boxShadow: {
        'neon-cyan': '0 0 15px rgba(6, 182, 212, 0.3)',
        'neon-red': '0 0 15px rgba(239, 68, 68, 0.3)',
        'neon-green': '0 0 15px rgba(16, 185, 129, 0.3)',
      }
    },
  },
  plugins: [],
}
