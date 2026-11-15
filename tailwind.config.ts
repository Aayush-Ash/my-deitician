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
          DEFAULT: "#0D3B22",
          50: "#F2F7F4",
          100: "#E3EFE8",
          200: "#C6DFC5",
          300: "#98C497",
          400: "#5A9E59",
          500: "#2B7B34",
          600: "#1E6029",
          700: "#164B20",
          800: "#0D3B22",
          900: "#092918",
          950: "#04150C",
        },
        cream: {
          DEFAULT: "#FFF8F0",
          50: "#FFFFFF",
          100: "#FFFDF9",
          200: "#FFF8F0",
          300: "#FBF2E5",
          400: "#F5E8D4",
          500: "#EBDBBF",
          600: "#D6C3A1",
        },
        sand: {
          DEFAULT: "#F4EDE2",
          light: "#FAF5EE",
          dark: "#E8DECة",
        },
        sage: {
          DEFAULT: "#3A7D5C",
          light: "#EAF3ED",
          dark: "#214C37",
        },
        gold: {
          DEFAULT: "#D4A359",
          light: "#F7EEDB",
        }
      },
      fontFamily: {
        sans: ["var(--font-outfit)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      borderRadius: {
        'arch': '4rem',
        'arch-lg': '6rem',
      },
      boxShadow: {
        'soft': '0 10px 30px -10px rgba(13, 59, 34, 0.08)',
        'lift': '0 20px 40px -15px rgba(13, 59, 34, 0.12)',
        'card': '0 4px 20px rgba(0, 0, 0, 0.04)',
      }
    },
  },
  plugins: [],
};
export default config;

