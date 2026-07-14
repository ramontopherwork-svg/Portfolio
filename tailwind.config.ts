import type { Config } from "tailwindcss";
const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#070708",
        foreground: "#F7F7F8",
        muted: "#A1A1AA",
        border: "rgba(255,255,255,.10)",
        accent: "#A78BFA",
      },
      boxShadow: { glow: "0 0 60px rgba(139,92,246,.18)" },
      animation: { "gradient-x": "gradient-x 10s ease infinite" },
      keyframes: { "gradient-x": { "0%,100%": { backgroundPosition: "0% 50%" }, "50%": { backgroundPosition: "100% 50%" } } }
    }
  },
  plugins: []
};
export default config;
