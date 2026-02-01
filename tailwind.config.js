/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  theme: {
    extend: {
      colors: {
        void: '#050505',
        'void-light': '#0a0a0f',
        'void-deep': '#020204',
        nebula: '#1a1a2e',
        'nebula-purple': '#2d1b4e',
        'nebula-blue': '#1b2d4e',
        'neon-yellow': '#FFD700',
        'neon-orange': '#FFA500',
        'neon-cyan': '#00F0FF',
        'neon-pink': '#FF00FF',
        'neon-green': '#00FF88',
        'text-main': '#F8FAFC',
        'text-muted': '#94A3B8',
        'text-dim': '#64748B',
      },
      fontFamily: {
        syncopate: ['Syncopate', 'sans-serif'],
        space: ['Space Grotesk', 'sans-serif'],
        orbitron: ['Orbitron', 'monospace'],
      },
    },
  },
  plugins: [],
}
