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
          DEFAULT: '#FC4C02',
          50: '#FFF1EB',
          100: '#FFE0D1',
          200: '#FFC1A3',
          300: '#FFA175',
          400: '#FF8147',
          500: '#FC4C02',
          600: '#C93C01',
          700: '#962D01',
          800: '#631E00',
          900: '#310F00',
        },
        secondary: {
          DEFAULT: '#2A5298',
          50: '#E8EDF7',
          100: '#D2DBEF',
          200: '#A5B7DF',
          300: '#7893CF',
          400: '#4B6FBF',
          500: '#2A5298',
          600: '#20407A',
          700: '#182F5B',
          800: '#101F3D',
          900: '#080F1E',
        },
        dark: '#1E3C72',
        light: '#F8F9FA',
        gray: {
          50: '#F9FAFB',
          100: '#F3F4F6',
          200: '#E5E7EB',
          300: '#D1D5DB',
          400: '#9CA3AF',
          500: '#6B7280',
          600: '#4B5563',
          700: '#374151',
          800: '#1F2937',
          900: '#111827',
        },
      },
      fontFamily: {
        sans: ['Lato', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 4px 20px rgba(0, 0, 0, 0.08)',
        'card-hover': '0 8px 30px rgba(0, 0, 0, 0.12)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}
