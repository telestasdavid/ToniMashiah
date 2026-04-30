import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        cream: "#FBF6EE",
        cocoa: { DEFAULT: "#3B2417", soft: "#5A3A2A" },
        caramel: { DEFAULT: "#C77B3F", deep: "#A86329" },
        sage: "#7E8F6E",
        ink: "#1B1410",
      },
      fontFamily: {
        he: ["var(--font-heebo)", "system-ui", "Segoe UI Hebrew", "Arial"],
        en: ["var(--font-inter)", "system-ui", "Arial"],
        display: ["var(--font-fraunces)", "Georgia", "serif"],
      },
      maxWidth: {
        prose: "68ch",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 240ms ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-rtl")],
};

export default config;
