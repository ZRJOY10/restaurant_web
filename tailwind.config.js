/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
        },
        secondary: {
          50: '#fef7f0',
          100: '#fde6d7',
          200: '#fbc8a8',
          300: '#f7a373',
          400: '#f2783c',
          500: '#ee5a24',
          600: '#df401a',
          700: '#b92f17',
          800: '#94281a',
          900: '#772318',
        }
      },
      fontFamily: {
        'primary': ['Inter', 'sans-serif'],
        'heading': ['Playfair Display', 'serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out',
        'slide-up': 'slideUp 0.8s ease-out',
        'bounce-slow': 'bounce 3s infinite',
        'pulse-slow': 'pulse 3s infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(50px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgb(249 115 22 / 0.5), 0 0 10px rgb(249 115 22 / 0.3), 0 0 15px rgb(249 115 22 / 0.2)' },
          '100%': { boxShadow: '0 0 10px rgb(249 115 22 / 0.8), 0 0 20px rgb(249 115 22 / 0.6), 0 0 30px rgb(249 115 22 / 0.4)' },
        }
      }
    },
  },
  plugins: [],
}
