/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        neon: "#00f6ff",
        background: "#0b0f1a",
        panel: "#111827",
      },
    },
  },
  plugins: [],
};