
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],

  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#142D4E',
          dark: '#0D2038',
        },
        gold: {
          DEFAULT: '#D4A85A',
          hover: '#BD9148',
        },
        ivory: '#F5F3EF',
        beige: '#E8DCC8',
      },

      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['Poppins', 'sans-serif'],
      },

      maxWidth: {
        '8xl': '88rem',
      },

      // All keyframes in ONE object
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },

        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },

        kenburns: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.08)' },
        },

        // First row: Right to Left
        'gallery-scroll': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },

        // Second row: Left to Right
        'gallery-scroll-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },

      // All animations
      animation: {
        'fade-up': 'fade-up 0.7s ease-out both',
        'fade-in': 'fade-in 0.9s ease-out both',
        kenburns: 'kenburns 12s ease-out both',

        'gallery-left': 'gallery-scroll 100s linear infinite',
        'gallery-right': 'gallery-scroll-reverse 100s linear infinite',
      },
    },
  },

  plugins: [],
};
