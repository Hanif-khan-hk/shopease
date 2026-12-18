import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export const THEME_STORAGE_KEY = 'shopease-theme';
const DARK_QUERY = '(prefers-color-scheme: dark)';

const ThemeContext = createContext(null);

const getSystemTheme = () => (window.matchMedia?.(DARK_QUERY).matches ? 'dark' : 'light');

/**
 * Until the user presses the toggle, the theme follows the OS setting (live).
 * Once they choose, that choice is saved in localStorage and wins on every visit.
 */
export function ThemeProvider({ children }) {
  const [saved, setSaved] = useLocalStorage(THEME_STORAGE_KEY, null);
  const [systemTheme, setSystemTheme] = useState(getSystemTheme);
  const theme = saved === 'dark' || saved === 'light' ? saved : systemTheme;

  useEffect(() => {
    const mq = window.matchMedia?.(DARK_QUERY);
    if (!mq) return undefined;
    const onChange = (e) => setSystemTheme(e.matches ? 'dark' : 'light');
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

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
