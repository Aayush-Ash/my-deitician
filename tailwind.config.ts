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
        sunk: '#E7DFD5',
        ink: {
          DEFAULT: '#163F43',
          muted: '#53686A',
          subtle: '#6A7B7C',
        },
        tealdeep: {
          DEFAULT: '#1E5358',
          hover: '#163F43',
          band: '#1B4247',
          foot: '#163F43',
        },
        kick: '#23756E',
        care: {
          DEFAULT: '#2BB5A5',
          tint: '#E2F1EE',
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
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
      },
      borderRadius: {
        card: '28px',
      },
      boxShadow: {
        soft: '0 24px 48px -24px rgba(22, 63, 67, 0.35)',
        lift: '0 30px 60px -36px rgba(22, 63, 67, 0.5)',
        card: '0 1px 0 #E3D9CE, 0 30px 60px -40px rgba(22, 63, 67, 0.35)',
      },
    },
  },
  plugins: [],
};

export default config;
