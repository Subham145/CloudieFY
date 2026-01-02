/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#ea005a',
        'dark-bg': '#020617',
        'dark-surface': '#0F172A',
        'dark-hover': '#1E293B',
        'text-light': '#E5E7EB',
        'accent': '#ea005a',
        'cloudiefy-red': '#ea005a',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(234, 0, 90, 0.3)' },
          '100%': { boxShadow: '0 0 30px rgba(234, 0, 90, 0.6)' },
        },
      },
    },
  },
  plugins: [
    require('lightswind/plugin'),],
}
