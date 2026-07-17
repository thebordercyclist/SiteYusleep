import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "navy-deep": "#10182F",
        "navy-night": "#182445",
        lavender: "#8275C7",
        "lavender-light": "#DCD8F4",
        "white-warm": "#FAF9F6",
        "teal-trust": "#42A6A1",
        "gold-soft": "#D9B66F",
        "coral-cta": "#F27A5A",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      backgroundImage: {
        "night-gradient":
          "radial-gradient(120% 120% at 15% 0%, #212a4d 0%, #182445 42%, #10182F 100%)",
        "night-gradient-soft":
          "linear-gradient(180deg, #10182F 0%, #182445 100%)",
      },
      boxShadow: {
        glow: "0 0 60px -12px rgba(130, 117, 199, 0.45)",
        card: "0 8px 30px -12px rgba(16, 24, 47, 0.15)",
      },
      keyframes: {
        drift: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        twinkle: {
          "0%, 100%": { opacity: "0.25" },
          "50%": { opacity: "0.9" },
        },
        breathe: {
          "0%, 100%": { transform: "scale(1)", opacity: "0.55" },
          "50%": { transform: "scale(1.08)", opacity: "0.9" },
        },
      },
      animation: {
        drift: "drift 6s ease-in-out infinite",
        twinkle: "twinkle 3.2s ease-in-out infinite",
        breathe: "breathe 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
