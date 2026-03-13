module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          dark: '#061426',
          darker: '#02080D'
        },
        gold: {
          main: '#BF9A56',
          dark: '#BF925A'
        },
        text: {
          light: '#F2F2F2'
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        serif: ['Playfair Display', 'serif']
      },
      boxShadow: {
        accent: '0 10px 30px rgba(191,154,86,0.15)'
      },
      keyframes: {
        blob: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.05)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.95)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        },
      },
      animation: {
        blob: 'blob 8s infinite'
      }
    },
  },
  plugins: [],
}
