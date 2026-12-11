import { useState, useLayoutEffect, useSyncExternalStore, useCallback } from 'react';
import type { ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { ThemeContext } from './ThemeContext';
import type { ColorMode } from './ThemeContext';

// Colour tokens live in index.css (:root / .dark). This provider only decides
// which set is active. index.html runs the same logic inline before first paint,
// so a dark-mode visitor never sees a white flash while the bundle loads.
const STORAGE_KEY = 'color-mode';
const ACCENT = { light: '#0071E3', dark: '#2997FF' };

const query = '(prefers-color-scheme: dark)';
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(query);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};
const systemIsDark = () => window.matchMedia(query).matches;

const readMode = (): ColorMode => {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved === 'light' || saved === 'dark' ? saved : 'system';
};

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [mode, setModeState] = useState<ColorMode>(readMode);
  const systemDark = useSyncExternalStore(subscribe, systemIsDark);
  const isDark = mode === 'dark' || (mode === 'system' && systemDark);

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDark);
    root.style.colorScheme = isDark ? 'dark' : 'light';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', isDark ? '#000000' : '#ffffff');
  }, [isDark]);

  const setMode = useCallback((next: ColorMode) => {
    if (next === 'system') localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, next);

    // Cross-fade between the old and new palette instead of an abrupt swap.
    const canTransition =
      'startViewTransition' in document &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canTransition) {
      setModeState(next);
      return;
    }
    document.startViewTransition(() => flushSync(() => setModeState(next)));
  }, []);

  return (
    <ThemeContext.Provider value={{ mode, setMode, isDark, accent: isDark ? ACCENT.dark : ACCENT.light }}>
      {children}
    </ThemeContext.Provider>
  );
};
