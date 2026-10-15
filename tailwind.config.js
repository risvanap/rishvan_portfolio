/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        warm: {
          DEFAULT: '#F4F0EC',
          50: '#FCFAF8',
          100: '#F4F0EC',
          200: '#E8E1D8',
          300: '#DDD2C4',
        },
        dark: {
          DEFAULT: '#151515',
          surface: '#1A1A1A',
          card: '#202020',
          border: 'rgba(255, 255, 255, 0.12)',
        },
        orange: {
          DEFAULT: '#FF6A00',
          hover: '#E85E00',
          light: 'rgba(255, 106, 0, 0.12)',
          glow: 'rgba(255, 106, 0, 0.35)',
        },
      },
      fontFamily: {
        display: ['"Bebas Neue"', '"Syne"', 'sans-serif'],
        heading: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 18s linear infinite',
        'bounce-subtle': 'bounceSubtle 3s ease-in-out infinite',
        'fade-in-up': 'fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'marquee': 'marquee 30s linear infinite',
      },
      keyframes: {
        bounceSubtle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      }
    },
  },
  plugins: [],
}
