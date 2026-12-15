/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#120610',
        'ink-2': '#1c0a18',
        'ink-3': '#2a1024',
        cream: '#fbf1e6',
        blush: '#f6cad4',
        rose: '#e08a9e',
        'rose-deep': '#b9556e',
        gold: '#dcb26f',
        'gold-deep': '#b08a3c',
      },
      fontFamily: {
        serif: [
          '"Playfair Display"',
          'Georgia',
          'serif',
          '"Segoe UI Emoji"',
          '"Apple Color Emoji"',
          '"Noto Color Emoji"',
        ],
        sans: [
          '"Plus Jakarta Sans"',
          'system-ui',
          'sans-serif',
          '"Segoe UI Emoji"',
          '"Apple Color Emoji"',
          '"Noto Color Emoji"',
        ],
        hand: [
          '"Dancing Script"',
          'cursive',
          '"Segoe UI Emoji"',
          '"Apple Color Emoji"',
          '"Noto Color Emoji"',
        ],
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(220, 178, 111, 0.55)',
        soft: '0 20px 60px -25px rgba(0, 0, 0, 0.75)',
      },
      keyframes: {
        'float-up': {
          '0%': { transform: 'translate3d(0, 15vh, 0) rotate(-4deg)', opacity: '0' },
          '10%': { opacity: '1' },
          '85%': { opacity: '1' },
          '100%': { transform: 'translate3d(0, -115vh, 0) rotate(5deg)', opacity: '0' },
        },
        sway: {
          '0%, 100%': { transform: 'translateX(-8px) rotate(-2deg)' },
          '50%': { transform: 'translateX(8px) rotate(2deg)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.15', transform: 'scale(0.85)' },
          '50%': { opacity: '1', transform: 'scale(1.15)' },
        },
        'heart-drift': {
          '0%': { transform: 'translateY(0) scale(0.7)', opacity: '0' },
          '35%': { opacity: '0.85' },
          '100%': { transform: 'translateY(-90vh) scale(1.1)', opacity: '0' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.45', transform: 'scale(1)' },
          '50%': { opacity: '0.9', transform: 'scale(1.06)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'bounce-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(10px)' },
        },
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
      },
      animation: {
        'float-up': 'float-up linear infinite',
        sway: 'sway 6s ease-in-out infinite',
        twinkle: 'twinkle 4s ease-in-out infinite',
        'heart-drift': 'heart-drift 12s ease-in infinite',
        'pulse-glow': 'pulse-glow 6s ease-in-out infinite',
        'fade-up': 'fade-up 0.9s cubic-bezier(0.16, 1, 0.3, 1) both',
        'bounce-slow': 'bounce-slow 2.4s ease-in-out infinite',
        blink: 'blink 1s step-end infinite',
      },
    },
  },
  plugins: [],
}
