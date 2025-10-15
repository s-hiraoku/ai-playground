/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        priority: {
          high: '#EF4444',
          medium: '#EAB308',
          low: '#22C55E',
        },
        status: {
          pending: '#9CA3AF',
          'in-progress': '#3B82F6',
          completed: '#22C55E',
        },
      },
    },
  },
  plugins: [],
}
