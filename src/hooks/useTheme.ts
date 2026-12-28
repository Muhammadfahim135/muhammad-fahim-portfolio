import { useEffect, useState } from 'react';

/** The inline script in <head> sets the theme before first paint; this keeps React in step with it. */
export function useTheme() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'));
  }, []);

  const toggle = () => {
    const next = !document.documentElement.classList.contains('dark');
    document.documentElement.classList.toggle('dark', next);
    setDark(next);
    try {
      localStorage.setItem('mf-theme', next ? 'dark' : 'light');
    } catch {
      // Storage can be blocked; the choice then lasts until the page is closed.
    }
  };

  return { dark, toggle };
}
