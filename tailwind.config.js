/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          purple: "#bf4aff",
          blue: "#00f3ff",
          pink: "#ff2d87",
        },
        dark: {
          100: "#1a1a2e",
          200: "#0f0f23",
          300: "#0a0a15",
        },
      },
      fontFamily: {
        space: ["'Space Grotesk'", "sans-serif"],
      },
      boxShadow: {
        neon: "0 0 5px #bf4aff, 0 0 20px #bf4aff",
        neonBlue: "0 0 5px #00f3ff, 0 0 20px #00f3ff",
      },
    },
  },
  plugins: [],
}