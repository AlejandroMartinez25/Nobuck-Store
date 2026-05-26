/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Sora', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        obsidian: {
          50: '#f5f5f0',
          100: '#e8e8df',
          200: '#d0cfbf',
          300: '#b0ae97',
          400: '#908e74',
          500: '#76745c',
          600: '#5c5a47',
          700: '#46453a',
          800: '#2a2922',
          900: '#181710',
          950: '#0d0c08',
        },
        ivory: {
          50: '#fffff8',
          100: '#fefef0',
          200: '#fdfce0',
          300: '#faf8c8',
          400: '#f5f1a8',
          500: '#ede87a',
          DEFAULT: '#f8f6ee',
        },
        copper: {
          light: '#d4956a',
          DEFAULT: '#c17f4a',
          dark: '#a06030',
        },
        sage: '#7a8c72',
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        'luxury': '0 4px 40px rgba(0,0,0,0.12), 0 1px 8px rgba(0,0,0,0.08)',
        'card': '0 2px 20px rgba(0,0,0,0.07)',
        'card-hover': '0 8px 40px rgba(0,0,0,0.14)',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease forwards',
        'fade-in': 'fadeIn 0.4s ease forwards',
        'slide-right': 'slideRight 0.3s ease forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideRight: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        }
      }
    },
  },
  plugins: [],
}
