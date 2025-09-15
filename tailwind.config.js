/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(0, 0%, 98%)',
        accent: 'hsl(210, 70%, 55%)',
        primary: 'hsl(170, 80%, 45%)',
        surface: 'hsl(0, 0%, 100%)',
        textPrimary: 'hsl(0, 0%, 15%)',
        textSecondary: 'hsl(0, 0%, 45%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
      },
      spacing: {
        'lg': '20px',
        'md': '12px',
        'sm': '8px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(0, 0%, 10%, 0.1)',
      },
    },
  },
  plugins: [],
}