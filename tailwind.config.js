/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          500: "#d5ab55",
        },
      },
      spacing: {
        "sidebar": "14rem",
      },
    },
  },
  plugins: [],
}
