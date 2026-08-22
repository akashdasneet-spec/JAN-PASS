/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gov: {
          blue: '#1E3A8A', // Deep Trust Slate Blue
          dark: '#0F172A',
          emerald: '#047857', // Growth Emerald
          amber: '#D97706', // Saffron Warmth
          slate: '#F8FAFC',
          card: '#FFFFFF',
          muted: '#475569',
          border: '#E2E8F0',
        },
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
