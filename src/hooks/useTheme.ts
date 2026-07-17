/**
 * useTheme — Client-side dark/light mode toggle.
 *
 * Strategy:
 * 1. Check localStorage for a saved preference.
 * 2. Fallback to system preference (prefers-color-scheme).
 * 3. Apply the 'dark' class to <html> immediately (no FOUC).
 * 4. Expose a toggle function for ThemeToggle component.
 *
 * Usage (inline <script> in Base.astro):
 *   import { initTheme, toggleTheme } from '@hooks/useTheme';
 */

const STORAGE_KEY = 'theme';

export type Theme = 'dark' | 'light';

/**
 * Read the resolved theme — localStorage > system preference.
 */
export function getTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';

  const stored = localStorage.getItem(STORAGE_KEY) as Theme | null;
  if (stored === 'dark' || stored === 'light') return stored;

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/**
 * Apply theme to the <html> element and persist to localStorage.
 */
export function setTheme(theme: Theme): void {
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  localStorage.setItem(STORAGE_KEY, theme);
  root.setAttribute('data-theme', theme);
}

/**
 * Initialize the theme. Call this in a blocking <script> in <head>
 * to prevent FOUC (Flash of Unstyled Content).
 */
export function initTheme(): void {
  setTheme(getTheme());
}

/**
 * Toggle between dark and light modes.
 * Returns the newly applied theme.
 */
export function toggleTheme(): Theme {
  const current = getTheme();
  const next: Theme = current === 'dark' ? 'light' : 'dark';
  setTheme(next);
  return next;
}

/**
 * Subscribe to system preference changes.
 * Useful for syncing with OS theme changes when no manual override is set.
 */
export function watchSystemTheme(callback: (theme: Theme) => void): () => void {
  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  const handler = (e: MediaQueryListEvent) => {
    // Only sync if no manual preference is stored
    if (!localStorage.getItem(STORAGE_KEY)) {
      const theme: Theme = e.matches ? 'dark' : 'light';
      setTheme(theme);
      callback(theme);
    }
  };
  mq.addEventListener('change', handler);
  return () => mq.removeEventListener('change', handler);
}
