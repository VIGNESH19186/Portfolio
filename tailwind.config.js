/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: { sans: ["Manrope", "system-ui", "sans-serif"], display: ["Caladea", "Georgia", "serif"], mono: ["Spline Sans Mono", "monospace"] },
      colors: {
        ink: "#263746", navy: "#33485f",
        indigo: { 50: "#f2fbfd", 100: "#e7eff2", 300: "#97acc8", 400: "#7186a2", 500: "#4c6079", 600: "#40536b", 700: "#34475e" },
        violet: { 500: "#653d27" },
      },
    },
  },
  plugins: [],
};
