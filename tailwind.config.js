/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(210, 40%, 45%)',
        accent: 'hsl(140, 60%, 50%)',
        background: 'hsl(210, 30%, 95%)',
        surface: 'hsl(210, 30%, 98%)',
        'text-primary': 'hsl(210, 30%, 15%)',
        'text-secondary': 'hsl(210, 30%, 40%)',
        dark: {
          background: 'hsl(248, 39%, 15%)',
          surface: 'hsl(248, 30%, 20%)',
          card: 'hsl(248, 25%, 18%)',
          text: 'hsl(0, 0%, 95%)',
          'text-secondary': 'hsl(0, 0%, 70%)',
          accent: 'hsl(280, 100%, 70%)',
          success: 'hsl(140, 60%, 50%)',
          warning: 'hsl(45, 100%, 60%)',
          danger: 'hsl(0, 70%, 60%)'
        }
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 30%, 15%, 0.1)',
      },
      animation: {
        'fade-in': 'fadeIn 250ms cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 250ms cubic-bezier(0.22,1,0.36,1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}