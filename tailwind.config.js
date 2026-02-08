/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#0a0a0a", // Dark Grey/Black
        graphite: "#202020",
        border: "rgba(255, 255, 255, 0.08)", 
        primary: "#ffffff", // White
        "electric-blue": "#007AFF", // System Blue
        accent: "#007AFF",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
