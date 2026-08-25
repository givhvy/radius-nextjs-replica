import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        radius: {
          bg: "#fafaf9",
          card: "#f2f1f0",
          border: "#e5e5e3",
          muted: "#524f49",
          muted2: "#6e6a65",
          black: "#0f0e0d",
          dark: "#0a0a0a",
        }
      },
      fontFamily: {
        sans: ["var(--font-geist)", "Inter", "system-ui", "sans-serif"],
      }
    },
  },
  plugins: [],
};
export default config;
