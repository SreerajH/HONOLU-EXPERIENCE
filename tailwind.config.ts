import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#f3ece0",
        "cream-d": "#e8dfd0",
        terracotta: "#b5552f",
        "terracotta-l": "#c96b43",
        "terracotta-d": "#8f3e1f",
        olive: "#5d6b3a",
        "olive-l": "#738050",
        "olive-d": "#3e4827",
        charcoal: "#241f1a",
        "charcoal-m": "#3d362e",
        "charcoal-muted": "#7a6f65",
        wheat: "#d8b878",
        "wheat-l": "#e8cc98",
        "wheat-d": "#b89448",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        body: ["var(--font-work-sans)", "system-ui", "sans-serif"],
        hand: ["var(--font-caveat)", "cursive"],
      },
      fontSize: {
        eyebrow: ["0.65rem", { lineHeight: "1.4", letterSpacing: "0.22em" }],
        "display-xl": ["clamp(3rem,7vw,6rem)", { lineHeight: "1.05" }],
        "display-lg": ["clamp(2.2rem,5vw,4rem)", { lineHeight: "1.08" }],
        "display-md": ["clamp(1.6rem,3.2vw,2.6rem)", { lineHeight: "1.16" }],
      },
      maxWidth: {
        content: "1240px",
      },
      boxShadow: {
        soft: "0 4px 24px -4px rgba(36,31,26,0.10)",
        card: "0 8px 32px -8px rgba(36,31,26,0.14)",
        image: "0 20px 60px -12px rgba(36,31,26,0.22)",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.7s ease forwards",
        fadeIn: "fadeIn 0.5s ease forwards",
      },
    },
  },
  plugins: [],
};

export default config;
