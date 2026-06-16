import { useState, useEffect, useCallback } from 'react';
import type { Theme } from '../types';

// Custom hook to manage dark/light theme with localStorage persistence
export const useTheme = () => {
  const [theme, setTheme] = useState<Theme>(() => {
    // Read from localStorage first, then system preference
    const stored = localStorage.getItem('portfolio-theme') as Theme;
    if (stored === 'dark' || stored === 'light') return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return { theme, toggleTheme, isDark: theme === 'dark' };
};
