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
        dark: "#0B0F19",
        main: "var(--text-color)",
        secondary: "var(--text-color)",
        soft: "var(--bg-color)",
        border: "var(--border-color)",
        accent: {
          purple: "#8B5CF6",
          blue: "#3B82F6",
          indigo: "#6366F1",
        }
      },
      backgroundImage: {
        'premium-gradient': "linear-gradient(to right, #8B5CF6, #3B82F6, #6366F1)",
        'glow-gradient': "radial-gradient(circle at center, rgba(139, 92, 246, 0.15) 0%, transparent 70%)",
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
