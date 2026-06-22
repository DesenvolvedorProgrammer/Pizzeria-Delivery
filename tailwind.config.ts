import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./store/**/*.{ts,tsx}",
    "./types/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-playfair)", "Georgia", "serif"]
      },
      colors: {
        fornella: {
          wine: "#450A0A",
          terracotta: "#991B1B",
          basil: "#166534",
          cream: "#FFF7ED",
          paper: "#FFFBF5",
          gold: "#C08457",
          espresso: "#3A2415",
          ink: "#1C1917",
          muted: "#57534E",
          border: "#E7D8C9"
        }
      },
      boxShadow: {
        premium: "0 24px 80px -32px rgba(69, 10, 10, 0.35)",
        soft: "0 18px 50px -30px rgba(58, 36, 21, 0.35)"
      },
      backgroundImage: {
        "paper-texture": "radial-gradient(circle at 1px 1px, rgba(153,27,27,0.08) 1px, transparent 0)",
        "warm-glow": "radial-gradient(circle at top left, rgba(192,132,87,0.28), transparent 35%), radial-gradient(circle at bottom right, rgba(153,27,27,0.16), transparent 35%)"
      }
    }
  },
  plugins: [require("tailwindcss-animate")]
};

export default config;
