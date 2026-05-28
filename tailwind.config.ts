import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        neonPink: "#ff4fd8",
        neonPurple: "#9d4cff",
        nightBg: "#0a0612",
      },
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        neon: "0 0 12px #ff4fd8, 0 0 24px #9d4cff",
      },
    },
  },
  plugins: [],
};
export default config;
