/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
// tailwind.config.js
extend: {
  keyframes: {
    'slide-up': {
      '0%': { transform: 'translateY(10px)', opacity: '0' },
      '100%': { transform: 'translateY(0)', opacity: '1' },
    },
    'pulse-slow': {
      '0%, 100%': { opacity: '0.7', transform: 'scale(1)' },
      '50%': { opacity: '0.9', transform: 'scale(1.05)' },
    }
  },
  animation: {
    'slide-up': 'slide-up 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards',
    'pulse-slow': 'pulse-slow 4s ease-in-out infinite',
  }
}
  },
  plugins: [],
}