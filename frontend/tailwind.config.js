/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Space Grotesk'", "system-ui", "sans-serif"]
      },
      colors: {
        brand: {
          50: "#f2fbf9",
          100: "#d3f5ed",
          200: "#a8eadb",
          300: "#74dcc5",
          400: "#37c4a8",
          500: "#1da88d",
          600: "#118874",
          700: "#116d5f",
          800: "#13574d",
          900: "#134840"
        }
      },
      boxShadow: {
        soft: "0 20px 45px -20px rgba(15, 23, 42, 0.35)"
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to right, rgba(148, 163, 184, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.08) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};
