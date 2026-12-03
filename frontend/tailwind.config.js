/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        blush: {
          50: '#FDF5F7',
          100: '#FAE6EC',
          200: '#F5CCD8',
          300: '#EBA8BE',
          400: '#DF7E9E',
          500: '#C95C82',
          600: '#AE4368',
        },
        cream: {
          50: '#FFFDF9',
          100: '#FBF7F0',
          200: '#F5EFE6',
        },
        lavender: {
          50: '#F6F3FB',
          100: '#EAE3F6',
          200: '#D6C9ED',
          400: '#9E86CA',
        },
        peach: {
          50: '#FFF5F0',
          100: '#FDE4D8',
          200: '#FACBB5',
        },
        beige: {
          100: '#F5EFE6',
          200: '#EAE0D2',
          300: '#D8C8B4',
        },
        ink: {
          900: '#2B2326',
          700: '#4B3E43',
          500: '#7A6970',
          300: '#B2A3A8',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(43, 35, 38, 0.08)',
        card: '0 4px 20px -4px rgba(201, 92, 130, 0.08)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.55s ease-out forwards',
      },
    },
  },
  plugins: [],
}
