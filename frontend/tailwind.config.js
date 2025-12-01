/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        maroon: {
          DEFAULT: '#800020',
          50: '#ffe6e6',
          100: '#ffcccc',
          200: '#ff9999',
          300: '#ff6666',
          400: '#ff3333',
          500: '#800020',
          600: '#660019',
          700: '#4d0013',
          800: '#33000c',
          900: '#1a0006',
        },
        gold: {
          DEFAULT: '#FFD700',
          50: '#fffef0',
          100: '#fffde0',
          200: '#fffbcc',
          300: '#fff9b3',
          400: '#fff799',
          500: '#FFD700',
          600: '#ccac00',
          700: '#998100',
          800: '#665600',
          900: '#332b00',
        },
        teal: {
          DEFAULT: '#008080',
          50: '#e6f7f7',
          100: '#ccf0f0',
          200: '#99e1e1',
          300: '#66d2d2',
          400: '#33c3c3',
          500: '#008080',
          600: '#006666',
          700: '#004d4d',
          800: '#003333',
          900: '#001a1a',
        },
      },
      fontFamily: {
        serif: ['Georgia', 'Times New Roman', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}





