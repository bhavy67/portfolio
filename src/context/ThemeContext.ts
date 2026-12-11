import { createContext, useContext } from 'react';

export type ColorMode = 'light' | 'dark' | 'system';

interface ThemeContextType {
  /** What the visitor picked (persisted). */
  mode: ColorMode;
  setMode: (mode: ColorMode) => void;
  /** What is actually on screen once "system" is resolved. */
  isDark: boolean;
  /** The single accent, as hex, for places that need a raw colour (e.g. the GitHub calendar). */
  accent: string;
}

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};
