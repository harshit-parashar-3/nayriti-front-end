import React, { createContext, useContext, useEffect } from 'react';
import { applyTheme } from '@/config/theme';

interface ThemeProviderProps {
  children: React.ReactNode;
}

interface ThemeProviderState {
  theme: 'light';
  actualTheme: 'light';
}

const initialState: ThemeProviderState = {
  theme: 'light',
  actualTheme: 'light',
};

const ThemeProviderContext = createContext<ThemeProviderState>(initialState);

export function ThemeProvider({
  children,
  ...props
}: ThemeProviderProps) {
  useEffect(() => {
    const root = window.document.documentElement;

    // Remove any existing theme classes
    root.classList.remove('light', 'dark');
    
    // Always use light theme
    root.classList.add('light');
    
    // Apply the light theme
    applyTheme();
  }, []);

  const value = {
    theme: 'light' as const,
    actualTheme: 'light' as const,
  };

  return (
    <ThemeProviderContext.Provider {...props} value={value}>
      {children}
    </ThemeProviderContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeProviderContext);

  if (context === undefined)
    throw new Error('useTheme must be used within a ThemeProvider');

  return context;
};