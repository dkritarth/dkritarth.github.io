import { useCallback, useSyncExternalStore } from 'react';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';
const darkQuery = () => window.matchMedia('(prefers-color-scheme: dark)');

/** The saved choice, or null when the visitor has never toggled (then the OS setting decides). */
function readSaved(): Theme | null {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Storage can be blocked (private mode); fall back to the system setting.
  }
  return null;
}

/** Toggles the `dark` class on <html>; the inline script in index.html applies it before first paint. */
function applyTheme(theme: Theme): void {
  const dark = theme === 'dark';
  document.documentElement.classList.toggle('dark', dark);
  document
    .querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')
    .forEach((meta) => meta.setAttribute('content', dark ? '#1d1e20' : '#eeeeeb'));
}

// Module-level store so every toggle instance (desktop and mobile header) shows the same state.
let saved: Theme | null = typeof window === 'undefined' ? null : readSaved();
let current: Theme =
  typeof window === 'undefined' ? 'light' : saved ?? (darkQuery().matches ? 'dark' : 'light');
const listeners = new Set<() => void>();

function setTheme(next: Theme, persist: boolean): void {
  current = next;
  if (persist) {
    saved = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // The choice still applies for this visit.
    }
  }
  applyTheme(next);
  listeners.forEach((listener) => listener());
}

if (typeof window !== 'undefined') {
  applyTheme(current);
  // Until the visitor picks a theme, follow OS changes live.
  darkQuery().addEventListener('change', (event) => {
    if (saved === null) setTheme(event.matches ? 'dark' : 'light', false);
  });
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useTheme(): { theme: Theme; toggle: () => void } {
  const theme = useSyncExternalStore(subscribe, () => current, () => 'light' as Theme);
  const toggle = useCallback(() => setTheme(current === 'dark' ? 'light' : 'dark', true), []);
  return { theme, toggle };
}
