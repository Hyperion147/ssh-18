// Roshni Creations Design System
// Extracted from brand logo and identity

export const theme = {
  // Brand Colors - from logo
  colors: {
    primary: {
      maroon: '#5C2E2E',      // Deep maroon from "RC" letters
      burgundy: '#6B3838',    // Rich burgundy
      darkBrown: '#4A2424',   // Darker shade
    },
    secondary: {
      rose: '#C9A393',        // Rose gold from floral elements
      peach: '#D4B5A5',       // Soft peach
      tan: '#B89080',         // Warm tan
    },
    neutral: {
      cream: '#F5F1ED',       // Background cream from logo
      lightCream: '#FAF8F6',  // Lighter cream
      warmGray: '#E8E4E0',    // Warm gray
      darkGray: '#4A4A4A',    // Text gray
    },
    accent: {
      gold: '#C9A393',        // Accent gold
      lightGold: '#E5D4C8',   // Light gold
    },
  },

  // Typography - elegant and feminine
  typography: {
    fontFamily: {
      heading: 'var(--font-serif)',  // Elegant serif for headings
      body: 'var(--font-sans)',      // Clean sans for body
      accent: 'var(--font-script)',  // Script for special elements
    },
    fontSize: {
      xs: '0.75rem',    // 12px
      sm: '0.875rem',   // 14px
      base: '1rem',     // 16px
      lg: '1.125rem',   // 18px
      xl: '1.25rem',    // 20px
      '2xl': '1.5rem',  // 24px
      '3xl': '1.875rem',// 30px
      '4xl': '2.25rem', // 36px
      '5xl': '3rem',    // 48px
    },
  },

  // Spacing - consistent rhythm
  spacing: {
    xs: '0.5rem',   // 8px
    sm: '1rem',     // 16px
    md: '1.5rem',   // 24px
    lg: '2rem',     // 32px
    xl: '3rem',     // 48px
    '2xl': '4rem',  // 64px
  },

  // Border Radius - soft and elegant
  borderRadius: {
    sm: '0.25rem',   // 4px
    md: '0.5rem',    // 8px
    lg: '1rem',      // 16px
    xl: '1.5rem',    // 24px
    full: '9999px',  // circular
  },

  // Shadows - subtle and refined
  shadows: {
    sm: '0 1px 2px 0 rgba(92, 46, 46, 0.05)',
    md: '0 4px 6px -1px rgba(92, 46, 46, 0.1)',
    lg: '0 10px 15px -3px rgba(92, 46, 46, 0.1)',
    xl: '0 20px 25px -5px rgba(92, 46, 46, 0.1)',
  },

  // Brand Identity
  brand: {
    name: 'Roshni Creations',
    tagline: 'Elegant handcrafted jewellery designed for timeless beauty and modern grace',
    logoUrl: 'https://raw.githubusercontent.com/SatyawanPanchal/roshni_creations_assets_ssh01/refs/heads/main/assets/RoshniCreationsLogo.webp',
  },
} as const;

export type Theme = typeof theme;
