import { useState, useLayoutEffect } from 'react';
import type { ReactNode } from 'react';
import { themes } from './themes';
import type { Theme } from './themes';
import { ThemeContext } from './ThemeContext';

const toChannels = (hex: string) =>
  [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)).join(' ');

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [currentTheme, setCurrentTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem('theme');
    return themes.find(t => t.id === savedTheme) || themes[0];
  });

  // Layout effect: vars land before first paint, so there's no frame without theme colours
  useLayoutEffect(() => {
    const root = document.documentElement;
    
    // Apply dark mode class
    if (currentTheme.isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.classList.toggle('mono', !!currentTheme.mono);

    // Apply CSS variables for dynamic colors
    root.style.setProperty('--color-primary', currentTheme.primary);
    root.style.setProperty('--color-accent', currentTheme.accent);
    
    // Tailwind's primary/accent (and purple/pink) palettes read these vars as "r g b"
    // channels (tailwind.config.js), so every shade + opacity modifier follows the theme.
    const setShades = (name: string, hex: string) => {
      const rgb = toChannels(hex).split(' ').map(Number);
      // [shade, additive delta, mono white-mix]. Additive lightening turns near-black
      // into mid-grey, so mono themes blend their light shades toward white instead.
      const steps: [number, number, number][] = [
        [50, 100, 0.95], [100, 80, 0.9], [200, 60, 0.75], [300, 40, 0.6], [400, 20, 0.35],
        [500, 0, 0], [600, -20, 0], [700, -40, 0], [800, -60, 0], [900, -80, 0],
      ];
      for (const [shade, delta, mix] of steps) {
        const channels = rgb
          .map(c => (currentTheme.mono && mix ? c + (255 - c) * mix : c + delta))
          .map(c => Math.round(Math.max(0, Math.min(255, c))))
          .join(' ');
        root.style.setProperty(`--tw-${name}-${shade}`, channels);
      }
    };
    setShades('primary', currentTheme.primary);
    setShades('accent', currentTheme.accent);
    root.style.setProperty('--on-primary', toChannels(currentTheme.onPrimary ?? '#FFFFFF'));

    // Save to localStorage
    localStorage.setItem('theme', currentTheme.id);
  }, [currentTheme]);

  const setTheme = (themeId: string) => {
    const theme = themes.find(t => t.id === themeId);
    if (theme) {
      setCurrentTheme(theme);
    }
  };

  return (
    <ThemeContext.Provider value={{ currentTheme, setTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  );
};
