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
        ink: {
          DEFAULT: '#1C3358',
          muted: '#4B5E7B',
          subtle: '#6A7B93',
        },
        forest: {
          DEFAULT: '#0F3D35',
          50: '#EEF5F3',
          100: '#DCEBE4',
          200: '#B8D6C9',
          700: '#144D43',
          800: '#0F3D35',
          900: '#0A2924',
          950: '#061B18',
        },
        lovneet: {
          DEFAULT: '#197A6B',
          dark: '#136054',
          light: '#229684',
        },
        sage: {
          DEFAULT: '#DCEBE4',
          light: '#EAF3EE',
          border: '#BFD6CC',
          dark: '#197A6B',
        },
        mist: {
          DEFAULT: '#E8EEF2',
          light: '#F3F6F9',
          dark: '#CFDCE4',
        },
        paper: {
          DEFAULT: '#FAF8F3',
          soft: '#F5F2EA',
          card: '#FFFFFF',
        },
        cream: {
          DEFAULT: '#EFE6C8',
          50: '#FFFFFF',
          100: '#FAF8F3',
          200: '#EFE6C8',
          300: '#E5D9B2',
        },
        gold: {
          DEFAULT: '#C6A24A',
          text: '#6D5A28',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        script: ['var(--font-script)', 'cursive'],
      },
      borderRadius: {
        card: '22px',
        arch: '4rem',
        'arch-lg': '12rem',
      },
      boxShadow: {
        soft: '0 12px 32px -12px rgba(28, 51, 88, 0.08)',
        lift: '0 24px 48px -16px rgba(28, 51, 88, 0.14)',
        card: '0 4px 20px rgba(28, 51, 88, 0.04)',
      },
    },
  },
  plugins: [],
};

export default config;
