/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      // Custom color palette for Blenta's pink/purple theme
      colors: {
        'blenta-pink': '#FF4081',      // Primary pink color for CTAs and main elements
        'blenta-fuchsia': '#C70039',   // Bright fuchsia for background start
        'blenta-purple': '#4B0082',    // Deep violet for background end and accents
        'blenta-white': '#FFFFFF',     // Pure white for text and highlights
        'blenta-teal': '#00CED1',      // Neon teal accent for highlights
      },
      // Custom font family for modern, friendly feel
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      // Custom gradient backgrounds
      backgroundImage: {
        'blenta-gradient': 'linear-gradient(135deg, #C70039 0%, #4B0082 100%)',
        'blenta-gradient-reverse': 'linear-gradient(315deg, #4B0082 0%, #C70039 100%)',
      },
      // Custom animations for interactive elements
      animation: {
        'bounce-slow': 'bounce 2s infinite',
        'pulse-pink': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
