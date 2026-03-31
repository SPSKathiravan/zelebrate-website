/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        purple: {
          brand: "#4B2E83",
          dark: "#3A2368",
          light: "#6B4FA0",
        },
        gold: {
          brand: "#D4AF37",
          light: "#E5C84B",
          dark: "#B8962E",
          glow: "rgba(212, 175, 55, 0.35)",
        },
      },
      fontFamily: {
        serif: ["'Instrument Serif'", "serif"],
        sans: ["'Inter'", "sans-serif"],
      },
      boxShadow: {
        gold: "0 8px 32px rgba(212, 175, 55, 0.25)",
        "gold-hover": "0 12px 48px rgba(212, 175, 55, 0.4)",
        card: "0 4px 24px rgba(75, 46, 131, 0.08)",
        "card-hover": "0 16px 48px rgba(75, 46, 131, 0.14)",
      },
    },
  },
  plugins: [],
};