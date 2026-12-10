import { useLayoutEffect, useState } from 'react';
import { ThemeContext } from '../hooks/useTheme';

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');

  useLayoutEffect(() => {
    const root = document.documentElement;
    if (root.dataset.theme === theme) return;

    root.dataset.themeChanging = '';
    root.dataset.theme = theme;

    const themeColor = getComputedStyle(root).getPropertyValue('--bg').trim();
    if (themeColor) document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeColor);

    // Let the new palette paint before restoring hover and focus transitions.
    let restoreFrame;
    const paintFrame = requestAnimationFrame(() => {
      restoreFrame = requestAnimationFrame(() => { delete root.dataset.themeChanging; });
    });

    return () => {
      cancelAnimationFrame(paintFrame);
      cancelAnimationFrame(restoreFrame);
      delete root.dataset.themeChanging;
    };
  }, [theme]);

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    try {
      localStorage.setItem('portfolio-theme', nextTheme);
    } catch {
      // The theme still applies when browser storage is unavailable.
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
