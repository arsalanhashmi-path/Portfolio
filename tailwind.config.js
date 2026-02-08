/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#fafafa", // Off-White
        graphite: "#fafafa",
        border: "rgba(0, 0, 0, 0.08)", 
        primary: "#000000", // Black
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
