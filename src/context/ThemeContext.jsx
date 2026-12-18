import { createContext, useCallback, useContext, useEffect, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export const THEME_STORAGE_KEY = 'shopease-theme';
export const DEFAULT_THEME = 'light';

const ThemeContext = createContext(null);

/**
 * The store opens in light mode. Pressing the toggle switches to dark,
 * and that choice is saved in localStorage for future visits.
 */
export function ThemeProvider({ children }) {
  const [saved, setSaved] = useLocalStorage(THEME_STORAGE_KEY, null);
  const theme = saved === 'dark' || saved === 'light' ? saved : DEFAULT_THEME;

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  const toggleTheme = useCallback(() => setSaved(theme === 'dark' ? 'light' : 'dark'), [theme, setSaved]);

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside <ThemeProvider>');
  return ctx;
}
