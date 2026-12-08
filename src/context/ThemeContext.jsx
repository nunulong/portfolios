import React, { createContext, useContext, useEffect, useState } from 'react';

const STORAGE_KEY = 'theme-preference';
const VALID_MODES = ['auto', 'light', 'dark'];

const ThemeContext = createContext(null);

const getSystemTheme = () => {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return 'light';
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

const getStoredMode = () => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return VALID_MODES.includes(saved) ? saved : 'auto';
  } catch {
    return 'auto';
  }
};

const applyThemeToDocument = (mode, systemTheme) => {
  const resolved = mode === 'auto' ? systemTheme : mode;
  const root = document.documentElement;
  root.setAttribute('data-theme', resolved);
  root.setAttribute('data-theme-mode', mode);
  root.style.colorScheme = resolved;

  const metaThemeColor = document.querySelector('meta[name="theme-color"]');
  if (metaThemeColor) {
    metaThemeColor.setAttribute('content', resolved === 'dark' ? '#090d16' : '#ffffff');
  }
  return resolved;
};

export const ThemeProvider = ({ children }) => {
  const [mode, setMode] = useState(getStoredMode);
  const [systemTheme, setSystemTheme] = useState(getSystemTheme);

  const resolvedTheme = mode === 'auto' ? systemTheme : mode;

  useEffect(() => {
    applyThemeToDocument(mode, systemTheme);
    try {
      window.localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }, [mode, systemTheme]);

  useEffect(() => {
    if (!window.matchMedia) return undefined;

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (event) => {
      setSystemTheme(event.matches ? 'dark' : 'light');
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, []);

  const setThemeMode = (nextMode) => {
    if (VALID_MODES.includes(nextMode)) {
      setMode(nextMode);
    }
  };

  return (
    <ThemeContext.Provider value={{ mode, resolvedTheme, setThemeMode }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
