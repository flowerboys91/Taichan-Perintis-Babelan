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
        brand: {
          bg: "#111111",
          surface: "#1B1B1B",
          orange: "#FF6B18",
          amber: "#FFC247",
          cream: "#FFF3E5",
          muted: "#A0A0A0",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Impact", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 32px rgba(255, 107, 24, 0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
