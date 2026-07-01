/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gymLime: '#c5f82a', // Premium Neon Lime Green
        gymRed: '#ff2a2a',  // High-energy Electric Red
        gymDark: '#070708', // Ultra Dark Background
        gymCard: '#121214', // Sleek Matte Charcoal Card
        gymGray: '#1e1e21', // Lighter Gray for components/borders
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
        bebas: ['"Bebas Neue"', 'cursive'],
        montserrat: ['Montserrat', 'sans-serif'],
      },
      boxShadow: {
        'lime-glow': '0 0 15px rgba(197, 248, 42, 0.35)',
        'red-glow': '0 0 15px rgba(255, 42, 42, 0.35)',
      },
      animation: {
        'glow-pulse': 'glowPulse 2.5s infinite alternate',
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
      },
      keyframes: {
        glowPulse: {
          '0%': { boxShadow: '0 0 5px rgba(197, 248, 42, 0.2)', borderColor: 'rgba(197, 248, 42, 0.3)' },
          '100%': { boxShadow: '0 0 20px rgba(197, 248, 42, 0.6)', borderColor: 'rgba(197, 248, 42, 1)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}
