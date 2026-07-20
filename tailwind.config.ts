import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // MoveBangkok brand — warm Thai-inspired palette
        sunset: {
          50: "#fff5ed",
          100: "#ffe8d4",
          200: "#ffcda8",
          300: "#ffa870",
          400: "#ff7a36",
          500: "#ff5a0f",
          600: "#f03d05",
          700: "#c72c06",
          800: "#9e250d",
          900: "#7f210e",
        },
        jade: {
          50: "#effefb",
          100: "#c7fff4",
          200: "#90ffe9",
          300: "#51f7dc",
          400: "#1de4ca",
          500: "#04c7b1",
          600: "#00a091",
          700: "#058075",
          800: "#0a655f",
          900: "#0d544f",
        },
        ink: {
          50: "#f6f6f7",
          100: "#e2e2e6",
          200: "#c5c6cd",
          300: "#a0a1ac",
          400: "#7c7d8b",
          500: "#616270",
          600: "#4d4e5a",
          700: "#3f3f49",
          800: "#26262d",
          900: "#161619",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
