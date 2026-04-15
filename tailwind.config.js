/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Pastel color palette matching 16-Personalities aesthetic
        'pastel-blue': '#A7C7E7',
        'pastel-green': '#C1E1C1',
        'pastel-purple': '#C8A2C8',
        'pastel-pink': '#F8C8DC',
        'pastel-yellow': '#FAF3E0',
        'pastel-gray': '#F5F5F5',
        'pastel-orange': '#FFD8B1',
        'pastel-teal': '#B2EBF2',
        // Primary brand colors
        'primary': '#4F46E5', // Indigo
        'secondary': '#10B981', // Emerald
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'serif': ['Georgia', 'serif'],
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
      },
      boxShadow: {
        'soft': '0 4px 20px rgba(0, 0, 0, 0.08)',
        'medium': '0 8px 30px rgba(0, 0, 0, 0.12)',
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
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
  plugins: [],
}