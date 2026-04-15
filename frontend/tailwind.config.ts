import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  "#f0fdf4",
          100: "#dcfce7",
          200: "#bbf7d0",
          300: "#86efac",
          400: "#4ade80",
          500: "#22c55e",
          600: "#16a34a",
          700: "#15803d",
          800: "#166534",
          900: "#14532d",
        },
        snetch: {
          green:  "var(--snetch-green, #00ff88)",
          cyan:   "var(--snetch-cyan, #00d4ff)",
          purple: "var(--snetch-purple, #a855f7)",
          dark:   "var(--snetch-dark, #0a0a0f)",
          card:   "var(--snetch-card, #111118)",
          border: "var(--snetch-border, #1e1e2e)",
          muted:  "var(--snetch-muted, #8b8b9a)",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgba(0,255,136,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(0,255,136,0.03) 1px,transparent 1px)",
      },
      backgroundSize: {
        grid: "40px 40px",
      },
      animation: {
        "glow-pulse": "glowPulse 2s ease-in-out infinite",
        "float":      "float 6s ease-in-out infinite",
        "slide-up":   "slideUp 0.5s ease-out",
        "fade-in":    "fadeIn 0.4s ease-out",
      },
      keyframes: {
        glowPulse: {
          "0%,100%": { boxShadow: "0 0 5px #00ff88, 0 0 20px #00ff8844" },
          "50%":     { boxShadow: "0 0 15px #00ff88, 0 0 40px #00ff8866" },
        },
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%":     { transform: "translateY(-10px)" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(20px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to:   { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
