/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primaryFrom: '#10B981',
        primaryTo: '#2563EB',
        secondary: '#EC4899',
        accent: '#F59E0B',
        textDark: '#1F2937',
        textMedium: '#6B7280',
      },
      boxShadow: {
        glass: '0 10px 30px rgba(0,0,0,0.08)',
      },
    },
  },
  plugins: [],
}
