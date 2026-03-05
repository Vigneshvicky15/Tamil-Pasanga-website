/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"]
      },
      colors: {
        brand: {
          300: "#fcd34d",
          400: "#fbbf24",
          500: "#fbbf24",
          600: "#f59e0b",
          700: "#d97706"
        }
      },
      boxShadow: {
        soft: "0 18px 45px rgba(15,23,42,0.75)"
      }
    }
  },
  plugins: []
};

