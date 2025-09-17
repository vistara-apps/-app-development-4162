/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg': 'hsl(215, 25%, 97%)',
        'accent': 'hsl(180, 80%, 40%)',
        'border': 'hsl(210, 20%, 85%)',
        'danger': 'hsl(0, 70%, 50%)',
        'primary': 'hsl(210, 95%, 45%)',
        'success': 'hsl(140, 60%, 40%)',
        'surface': 'hsl(210, 20%, 92%)',
        'warning': 'hsl(40, 80%, 45%)',
        'text-primary': 'hsl(210, 30%, 15%)',
        'text-secondary': 'hsl(210, 20%, 45%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
        'xl': '24px',
      },
      boxShadow: {
        'sm': '0 2px 4px hsla(210, 30%, 15%, 0.05)',
        'md': '0 8px 24px hsla(210, 30%, 15%, 0.1)',
        'lg': '0 16px 48px hsla(210, 30%, 15%, 0.15)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '20px',
        'xxl': '24px',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.22, 0.61, 0.36, 1) infinite',
      }
    },
  },
  plugins: [],
}