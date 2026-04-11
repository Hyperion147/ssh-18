import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors
        primary: {
          DEFAULT: 'var(--primary-maroon)',
          maroon: 'var(--primary-maroon)',
          burgundy: 'var(--primary-burgundy)',
          dark: 'var(--primary-dark-brown)',
        },
        // Secondary Colors
        secondary: {
          DEFAULT: 'var(--secondary-rose)',
          rose: 'var(--secondary-rose)',
          peach: 'var(--secondary-peach)',
          tan: 'var(--secondary-tan)',
        },
        // Neutral Colors
        neutral: {
          DEFAULT: 'var(--neutral-cream)',
          cream: 'var(--neutral-cream)',
          light: 'var(--neutral-light-cream)',
          gray: 'var(--neutral-warm-gray)',
          dark: 'var(--neutral-dark-gray)',
        },
        // Accent Colors
        accent: {
          DEFAULT: 'var(--accent-gold)',
          gold: 'var(--accent-gold)',
          light: 'var(--accent-light-gold)',
        },
        // Semantic Colors
        background: 'var(--background)',
        foreground: 'var(--foreground)',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        display: ['var(--font-display)', 'Georgia', 'serif'],
      },
      spacing: {
        xs: 'var(--spacing-xs)',
        sm: 'var(--spacing-sm)',
        md: 'var(--spacing-md)',
        lg: 'var(--spacing-lg)',
        xl: 'var(--spacing-xl)',
        '2xl': 'var(--spacing-2xl)',
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
        full: 'var(--radius-full)',
      },
      boxShadow: {
        sm: 'var(--shadow-sm)',
        md: 'var(--shadow-md)',
        lg: 'var(--shadow-lg)',
        xl: 'var(--shadow-xl)',
      },
      animation: {
        'float-slow': 'float-slow 7s ease-in-out infinite',
      },
      keyframes: {
        'float-slow': {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -14px, 0)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
