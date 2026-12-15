/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        night: {
          950: '#0b1120',
          900: '#111a2e',
          800: '#1a2743',
          700: '#253a60',
        },
        brawlyellow: {
          DEFAULT: '#ffc700',
          soft: '#ffe27a',
          deep: '#d9a300',
        },
        brawlteal: {
          DEFAULT: '#2ee6c8',
          deep: '#14b8a6',
        },
        brawlred: '#ff5a5a',
      },
      fontFamily: {
        display: ['"Russo One"', 'system-ui', 'sans-serif'],
        body: ['Nunito', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pop: {
          '0%': { opacity: '0', transform: 'translateY(16px) scale(0.98)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
      },
      animation: {
        floaty: 'floaty 4s ease-in-out infinite',
        pop: 'pop 0.5s ease-out both',
      },
    },
  },
  plugins: [],
};
