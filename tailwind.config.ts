import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        plum: {
          DEFAULT: "#220826",
          950: "#16041a",
          900: "#220826",
          800: "#2f1034",
          700: "#3f1a45",
          600: "#5a2d61",
        },
        cream: {
          DEFAULT: "#FBF7F0",
          200: "#F4EDE1",
          300: "#EAE0CF",
        },
        gold: {
          DEFAULT: "#CEAB26",
          300: "#E2C75E",
          600: "#A88A17",
        },
        ink: "#1B1915",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        serif: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Helvetica Neue", "Helvetica", "Arial", "sans-serif"],
      },
      maxWidth: {
        site: "1280px",
      },
      letterSpacing: {
        eyebrow: "0.22em",
      },
      keyframes: {
        "ken-burns": {
          from: { transform: "scale(1.04)" },
          to: { transform: "scale(1.12)" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "flow-r": {
          from: { left: "0%" },
          to: { left: "calc(100% - 6px)" },
        },
        "flow-l": {
          from: { left: "calc(100% - 6px)" },
          to: { left: "0%" },
        },
      },
      animation: {
        "flow-r": "flow-r 1.6s linear infinite",
        "flow-l": "flow-l 1.6s linear infinite",
        "ken-burns": "ken-burns 9s ease-out forwards",
        "fade-up": "fade-up 0.9s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [],
};

export default config;
