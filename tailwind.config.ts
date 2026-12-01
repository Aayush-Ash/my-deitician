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
        forest: {
          DEFAULT: "#233F16",
          50: "#F3F6F0",
          100: "#E4EBDD",
          200: "#C8D7BB",
          300: "#A4BD8F",
          400: "#7E9C66",
          500: "#616B47",
          600: "#4A5934",
          700: "#314B22",
          800: "#233F16",
          900: "#192F0F",
          950: "#0D1B07",
        },
        olive: {
          DEFAULT: "#616B47",
          light: "#7C875F",
          dark: "#4B5435",
          muted: "#6E7855",
        },
        cream: {
          DEFAULT: "#F7F4EC",
          50: "#FFFFFF",
          100: "#FBF9F4",
          200: "#F7F4EC",
          300: "#F2EFE6",
          400: "#EFECE2",
          500: "#E7E2D5",
          600: "#D2CCBC",
        },
        sand: {
          DEFAULT: "#F2EFE6",
          light: "#F8F6F0",
          dark: "#E5E0D3",
        },
        sage: {
          DEFAULT: "#8DA07E",
          light: "#DCE5D2",
          dark: "#4E5F42",
        },
        ink: {
          DEFAULT: "#2C3026",
          muted: "#5E6459",
          subtle: "#7A8073",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        script: ["var(--font-script)", "cursive"],
      },
      borderRadius: {
        arch: "4rem",
        "arch-lg": "12rem",
      },
      boxShadow: {
        soft: "0 10px 35px -12px rgba(35, 63, 22, 0.08)",
        lift: "0 20px 45px -15px rgba(35, 63, 22, 0.14)",
        card: "0 4px 20px rgba(44, 48, 38, 0.04)",
      },
    },
  },
  plugins: [],
};
export default config;
