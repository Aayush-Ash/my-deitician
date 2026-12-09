import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#F3EDE6',
        surf: '#FBF8F4',
        ink: {
          DEFAULT: '#12383B',
          muted: '#4D6365',
          subtle: '#6A7B7C',
        },
        tealdeep: {
          DEFAULT: '#195A5F',
          hover: '#134A4E',
          foot: '#12383B',
        },
        care: {
          DEFAULT: '#12B8B0',
          tint: '#D7EFEC',
        },
        coral: {
          DEFAULT: '#D97F6C',
          tint: '#F7E2DB',
          ink: '#A24E3C',
        },
        line: '#E3D9CE',
      },
      fontFamily: {
        sans: ['"Codan"', 'var(--font-sans)', 'system-ui', 'sans-serif'],
        serif: ['"Codan"', 'var(--font-sans)', 'system-ui', 'sans-serif'],
        script: ['var(--font-script)', 'cursive'],
      },
      borderRadius: {
        card: '24px',
        finder: '28px',
      },
      boxShadow: {
        soft: '0 24px 44px -28px rgba(18, 56, 59, 0.35)',
        lift: '0 30px 60px -30px rgba(18, 56, 59, 0.5)',
        card: '0 8px 24px -16px rgba(18, 56, 59, 0.2)',
      },
    },
  },
  plugins: [],
};

export default config;
