/**
 * Professional Theme Configuration
 * Central theme management for consistent styling across the application
 * Based on modern professional design patterns with enhanced contrast and sophistication
 */

export interface ThemeColors {
  // Core Colors
  background: string;
  foreground: string;
  primary: string;
  primaryForeground: string;
  secondary: string;
  secondaryForeground: string;
  accent: string;
  accentForeground: string;
  muted: string;
  mutedForeground: string;
  
  // UI Elements
  card: string;
  cardForeground: string;
  popover: string;
  popoverForeground: string;
  border: string;
  input: string;
  ring: string;
  
  // Status Colors
  destructive: string;
  destructiveForeground: string;
  success: string;
  successForeground: string;
  warning: string;
  warningForeground: string;
  
  // Brand Colors
  brand: {
    primary: string;
    secondary: string;
    accent: string;
    dark: string;
    light: string;
  };
  
  // Gradients
  gradients: {
    primary: string;
    secondary: string;
    accent: string;
    subtle: string;
    hero: string;
  };
  
  // Shadows
  shadows: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
    elegant: string;
    glow: string;
  };
}

export interface ThemeConfig {
  colors: {
    light: ThemeColors;
    dark: ThemeColors;
  };
  typography: {
    fontFamilies: {
      sans: string;
      serif: string;
      mono: string;
    };
    fontSizes: {
      xs: string;
      sm: string;
      base: string;
      lg: string;
      xl: string;
      '2xl': string;
      '3xl': string;
      '4xl': string;
      '5xl': string;
      '6xl': string;
    };
    fontWeights: {
      light: number;
      normal: number;
      medium: number;
      semibold: number;
      bold: number;
      extrabold: number;
    };
    lineHeights: {
      tight: number;
      normal: number;
      relaxed: number;
      loose: number;
    };
  };
  spacing: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
    '2xl': string;
    '3xl': string;
    '4xl': string;
    '5xl': string;
    '6xl': string;
  };
  borderRadius: {
    none: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
    full: string;
  };
  animations: {
    durations: {
      fast: string;
      normal: string;
      slow: string;
    };
    easings: {
      linear: string;
      easeIn: string;
      easeOut: string;
      easeInOut: string;
      bounce: string;
    };
  };
  breakpoints: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
    '2xl': string;
  };
}

// Professional Theme Configuration
export const professionalTheme: ThemeConfig = {
  colors: {
    light: {
      // Core Colors - Brand-focused professional design
      background: '0 0% 98%',           // Clean white background
      foreground: '203 100% 8%',        // Dark brand color for text (#062c4c in HSL)
      primary: '203 100% 15%',          // Your brand color #062c4c
      primaryForeground: '0 0% 98%',
      secondary: '203 25% 96%',         // Very light brand tint
      secondaryForeground: '203 100% 15%',
      accent: '203 90% 45%',            // Lighter brand accent
      accentForeground: '0 0% 98%',
      muted: '203 15% 94%',
      mutedForeground: '203 30% 40%',   // Muted brand color
      
      // UI Elements
      card: '0 0% 100%',
      cardForeground: '225 15% 15%',
      popover: '0 0% 100%',
      popoverForeground: '225 15% 15%',
      border: '220 8% 88%',             // More defined borders
      input: '220 8% 94%',
      ring: '217 91% 60%',
      
      // Status Colors
      destructive: '0 72% 51%',
      destructiveForeground: '0 0% 98%',
      success: '142 71% 45%',
      successForeground: '0 0% 98%',
      warning: '38 92% 50%',
      warningForeground: '0 0% 98%',
      
      // Brand Colors - Based on #062c4c
      brand: {
        primary: '203 100% 15%',        // Your brand color #062c4c
        secondary: '203 90% 45%',       // Lighter brand blue
        accent: '203 85% 55%',          // Accent brand blue
        dark: '203 100% 8%',            // Darker brand variant
        light: '203 25% 96%',           // Very light brand tint
      },
      
      // Gradients - Brand-focused
      gradients: {
        primary: 'linear-gradient(135deg, hsl(203 100% 15%) 0%, hsl(203 85% 25%) 100%)',
        secondary: 'linear-gradient(135deg, hsl(203 90% 45%) 0%, hsl(203 85% 55%) 100%)',
        accent: 'linear-gradient(135deg, hsl(203 85% 55%) 0%, hsl(203 90% 65%) 100%)',
        subtle: 'linear-gradient(180deg, hsl(0 0% 98%) 0%, hsl(203 15% 96%) 100%)',
        hero: 'linear-gradient(135deg, hsl(203 100% 15%) 0%, hsl(203 90% 45%) 50%, hsl(203 85% 55%) 100%)',
      },
      
      // Shadows - Brand-based
      shadows: {
        sm: '0 1px 2px hsl(203 100% 15% / 0.08)',
        md: '0 4px 6px hsl(203 100% 15% / 0.12)',
        lg: '0 10px 15px hsl(203 100% 15% / 0.16)',
        xl: '0 20px 25px hsl(203 100% 15% / 0.20)',
        elegant: '0 10px 30px hsl(203 100% 15% / 0.25)',
        glow: '0 0 20px hsl(203 90% 45% / 0.4)',
      },
    },
    dark: {
      // Core Colors - Brand-focused dark theme
      background: '203 40% 6%',         // Dark brand background
      foreground: '0 0% 98%',           // Pure white text for better contrast
      primary: '203 85% 60%',           // Brighter brand for dark theme
      primaryForeground: '203 40% 6%',
      secondary: '203 25% 10%',         // Dark brand secondary
      secondaryForeground: '0 0% 90%',
      accent: '203 80% 65%',            // Bright brand accent for dark
      accentForeground: '203 40% 6%',
      muted: '203 20% 10%',
      mutedForeground: '0 0% 75%',      // Better contrast for muted text
      
      // UI Elements
      card: '203 30% 8%',
      cardForeground: '0 0% 95%',
      popover: '203 30% 8%',
      popoverForeground: '0 0% 95%',
      border: '203 20% 15%',            // More visible borders in dark
      input: '203 20% 12%',
      ring: '203 80% 65%',
      
      // Status Colors
      destructive: '0 62% 45%',
      destructiveForeground: '0 0% 98%',
      success: '142 76% 36%',
      successForeground: '0 0% 98%',
      warning: '38 92% 50%',
      warningForeground: '0 0% 98%',
      
      // Brand Colors - Dark theme variants
      brand: {
        primary: '203 85% 60%',         // Bright brand for dark theme
        secondary: '203 80% 65%',       // Brighter brand secondary
        accent: '203 75% 70%',          // Brightest brand accent
        dark: '203 40% 6%',             // Very dark brand
        light: '203 25% 12%',           // Dark brand gray
      },
      
      // Gradients - Dark theme brand gradients
      gradients: {
        primary: 'linear-gradient(135deg, hsl(203 40% 6%) 0%, hsl(203 35% 12%) 100%)',
        secondary: 'linear-gradient(135deg, hsl(203 85% 60%) 0%, hsl(203 80% 65%) 100%)',
        accent: 'linear-gradient(135deg, hsl(203 80% 65%) 0%, hsl(203 75% 70%) 100%)',
        subtle: 'linear-gradient(180deg, hsl(203 40% 6%) 0%, hsl(203 35% 8%) 100%)',
        hero: 'linear-gradient(135deg, hsl(203 40% 6%) 0%, hsl(203 85% 60%) 50%, hsl(203 80% 65%) 100%)',
      },
      
      // Shadows
      shadows: {
        sm: '0 1px 2px hsl(0 0% 0% / 0.3)',
        md: '0 4px 6px hsl(0 0% 0% / 0.4)',
        lg: '0 10px 15px hsl(0 0% 0% / 0.5)',
        xl: '0 20px 25px hsl(0 0% 0% / 0.6)',
        elegant: '0 10px 30px hsl(0 0% 0% / 0.7)',
        glow: '0 0 20px hsl(217 91% 65% / 0.4)',
      },
    },
  },
  typography: {
    fontFamilies: {
      sans: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      serif: '"Merriweather", Georgia, "Times New Roman", serif',
      mono: '"JetBrains Mono", "Fira Code", Consolas, "Liberation Mono", Menlo, Courier, monospace',
    },
    fontSizes: {
      xs: '0.75rem',      // 12px
      sm: '0.875rem',     // 14px
      base: '1rem',       // 16px
      lg: '1.125rem',     // 18px
      xl: '1.25rem',      // 20px
      '2xl': '1.5rem',    // 24px
      '3xl': '1.875rem',  // 30px
      '4xl': '2.25rem',   // 36px
      '5xl': '3rem',      // 48px
      '6xl': '3.75rem',   // 60px
    },
    fontWeights: {
      light: 300,
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
      extrabold: 800,
    },
    lineHeights: {
      tight: 1.25,
      normal: 1.5,
      relaxed: 1.625,
      loose: 2,
    },
  },
  spacing: {
    xs: '0.25rem',    // 4px
    sm: '0.5rem',     // 8px
    md: '1rem',       // 16px
    lg: '1.5rem',     // 24px
    xl: '2rem',       // 32px
    '2xl': '2.5rem',  // 40px
    '3xl': '3rem',    // 48px
    '4xl': '4rem',    // 64px
    '5xl': '5rem',    // 80px
    '6xl': '6rem',    // 96px
  },
  borderRadius: {
    none: '0',
    sm: '0.25rem',    // 4px
    md: '0.375rem',   // 6px
    lg: '0.5rem',     // 8px
    xl: '0.75rem',    // 12px
    full: '9999px',
  },
  animations: {
    durations: {
      fast: '150ms',
      normal: '300ms',
      slow: '500ms',
    },
    easings: {
      linear: 'linear',
      easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
      easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
      easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
      bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    },
  },
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  },
};

// Theme utility functions
export const getThemeColor = (colorPath: string, theme: 'light' | 'dark' = 'light'): string => {
  const keys = colorPath.split('.');
  let value: any = professionalTheme.colors[theme];
  
  for (const key of keys) {
    value = value?.[key];
  }
  
  return value || '';
};

export const getThemeValue = (path: string): any => {
  const keys = path.split('.');
  let value: any = professionalTheme;
  
  for (const key of keys) {
    value = value?.[key];
  }
  
  return value;
};

// CSS Custom Properties Generator
export const generateCSSVariables = (theme: 'light' | 'dark' = 'light'): Record<string, string> => {
  const colors = professionalTheme.colors[theme];
  const variables: Record<string, string> = {};
  
  // Core colors
  variables['--background'] = colors.background;
  variables['--foreground'] = colors.foreground;
  variables['--primary'] = colors.primary;
  variables['--primary-foreground'] = colors.primaryForeground;
  variables['--secondary'] = colors.secondary;
  variables['--secondary-foreground'] = colors.secondaryForeground;
  variables['--accent'] = colors.accent;
  variables['--accent-foreground'] = colors.accentForeground;
  variables['--muted'] = colors.muted;
  variables['--muted-foreground'] = colors.mutedForeground;
  
  // UI elements
  variables['--card'] = colors.card;
  variables['--card-foreground'] = colors.cardForeground;
  variables['--popover'] = colors.popover;
  variables['--popover-foreground'] = colors.popoverForeground;
  variables['--border'] = colors.border;
  variables['--input'] = colors.input;
  variables['--ring'] = colors.ring;
  
  // Status colors
  variables['--destructive'] = colors.destructive;
  variables['--destructive-foreground'] = colors.destructiveForeground;
  variables['--success'] = colors.success;
  variables['--success-foreground'] = colors.successForeground;
  variables['--warning'] = colors.warning;
  variables['--warning-foreground'] = colors.warningForeground;
  
  // Brand colors
  variables['--brand-primary'] = colors.brand.primary;
  variables['--brand-secondary'] = colors.brand.secondary;
  variables['--brand-accent'] = colors.brand.accent;
  variables['--brand-dark'] = colors.brand.dark;
  variables['--brand-light'] = colors.brand.light;
  
  // Gradients
  variables['--gradient-primary'] = colors.gradients.primary;
  variables['--gradient-secondary'] = colors.gradients.secondary;
  variables['--gradient-accent'] = colors.gradients.accent;
  variables['--gradient-subtle'] = colors.gradients.subtle;
  variables['--gradient-hero'] = colors.gradients.hero;
  
  // Shadows
  variables['--shadow-sm'] = colors.shadows.sm;
  variables['--shadow-md'] = colors.shadows.md;
  variables['--shadow-lg'] = colors.shadows.lg;
  variables['--shadow-xl'] = colors.shadows.xl;
  variables['--shadow-elegant'] = colors.shadows.elegant;
  variables['--shadow-glow'] = colors.shadows.glow;
  
  return variables;
};

// Theme context helper
export const applyTheme = (theme: 'light' | 'dark' = 'light'): void => {
  const variables = generateCSSVariables(theme);
  const root = document.documentElement;
  
  Object.entries(variables).forEach(([key, value]) => {
    root.style.setProperty(key, value);
  });
  
  // Update class for dark mode
  if (theme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
};

export default professionalTheme;