import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: "#080303",
          secondary: "#110707",
          deep: "#110707",
          card: "rgba(17, 7, 7, 0.72)",
        },
        crimson: {
          deep: "#5B0712",
          DEFAULT: "#FF2438",
          bright: "#FF4D61",
          secondary: "#5B0712",
          glow: "rgba(255, 36, 56, 0.35)",
        },
        text: {
          primary: "#FFFFFF",
          secondary: "#B8AEB0",
          muted: "#766B6D",
        },
        emerald: {
          accent: "#34d399",
        },
      },
      fontFamily: {
        sans: ["var(--font-outfit)", "system-ui", "sans-serif"],
        display: ["var(--font-bebas)", "system-ui", "sans-serif"],
        hand: ["var(--font-caveat)", "cursive"],
        mono: ["var(--font-fira)", "monospace"],
      },
      backgroundImage: {
        "crimson-radial":
          "radial-gradient(circle at 50% 0%, rgba(255, 36, 56, 0.16), transparent 60%)",
        "obsidian-grid":
          "linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)",
      },
      boxShadow: {
        glass:
          "0 12px 36px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.07)",
        "crimson-glow": "0 0 32px rgba(255, 36, 56, 0.28)",
      },
    },
  },
  plugins: [],
};

export default config;
