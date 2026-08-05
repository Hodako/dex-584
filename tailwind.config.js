/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./ubl/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ubl: {
          50: '#eef7ff',
          100: '#d9ecff',
          500: '#0056b3',
          600: '#004b93',
          700: '#003b75',
          800: '#002c58',
          900: '#001e3d',
        },
        sbp: {
          dark: '#0a3d20',
          main: '#0c4728',
          light: '#0e5530',
          accent: '#4ade80',
        }
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
      }
    },
  },
  plugins: [],
}
