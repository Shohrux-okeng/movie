/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Bebas Neue", "sans-serif"],
        body: ["Plus Jakarta Sans", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      colors: {
        ink: "#0a0a1a",
        magenta: "#ff2e92",
        orange: "#ff8a3d",
        cyan: "#2ee6d6",
        gold: "#ffd23f",
        violet: "#8b5cf6",
      },
    },
  },
  plugins: [],
};
