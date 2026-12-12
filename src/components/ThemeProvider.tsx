'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';

export type Theme = 'light' | 'dark';
export type ThemePreference = Theme | 'system';

interface ThemeContextValue {
  theme: Theme;
  themePreference: ThemePreference;
  mounted: boolean;
  setTheme: (theme: Theme) => void;
  setThemePreference: (preference: ThemePreference) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

const STORAGE_KEY = 'theme';

function getSystemTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

function applyThemeClass(theme: Theme) {
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
}

export function ThemeProvider({children}: {children: ReactNode}) {
  const [themePreference, setThemePreferenceState] =
    useState<ThemePreference>('system');
  const [theme, setThemeState] = useState<Theme>('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    let initialPreference: ThemePreference = 'system';
    let resolvedTheme: Theme = 'light';

    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === 'dark' || stored === 'light') {
        initialPreference = stored;
        resolvedTheme = stored;
      } else {
        initialPreference = 'system';
        resolvedTheme = getSystemTheme();
      }
    } catch {
      resolvedTheme = document.documentElement.classList.contains('dark')
        ? 'dark'
        : 'light';
      initialPreference = resolvedTheme;
    }

    setThemePreferenceState(initialPreference);
    setThemeState(resolvedTheme);
    applyThemeClass(resolvedTheme);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || themePreference !== 'system') return;

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (event: MediaQueryListEvent) => {
      const nextResolved: Theme = event.matches ? 'dark' : 'light';
      setThemeState(nextResolved);
      applyThemeClass(nextResolved);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [mounted, themePreference]);

  const setThemePreference = useCallback((nextPreference: ThemePreference) => {
    setThemePreferenceState(nextPreference);
    const resolvedTheme: Theme =
      nextPreference === 'system' ? getSystemTheme() : nextPreference;
    setThemeState(resolvedTheme);
    applyThemeClass(resolvedTheme);

    try {
      if (nextPreference === 'system') {
        window.localStorage.removeItem(STORAGE_KEY);
      } else {
        window.localStorage.setItem(STORAGE_KEY, nextPreference);
      }
    } catch {
      // Ignore storage access errors in restricted environments
    }
  }, []);

  const setTheme = useCallback(
    (nextTheme: Theme) => {
      setThemePreference(nextTheme);
    },
    [setThemePreference],
  );

  const toggleTheme = useCallback(() => {
    setThemeState((current) => {
      const nextTheme: Theme = current === 'dark' ? 'light' : 'dark';
      setThemePreferenceState(nextTheme);
      applyThemeClass(nextTheme);
      try {
        window.localStorage.setItem(STORAGE_KEY, nextTheme);
      } catch {
        // Ignore storage access errors in restricted environments
      }
      return nextTheme;
    });
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        themePreference,
        mounted,
        setTheme,
        setThemePreference,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
