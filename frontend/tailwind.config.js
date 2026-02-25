module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        premium: {
          black: '#0a0a0a',
          dark: '#171717',
          gray: '#262626',
          gold: '#d4af37',
          lightGold: '#f3e5ab',
          text: '#f5f5f5',
          muted: '#a3a3a3',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      boxShadow: {
        'glow': '0 0 15px rgba(212, 175, 55, 0.3)',
      }
    },
  },
  plugins: [],
};