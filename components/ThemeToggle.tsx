import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../theme';

/** Switches between light and dark. The first visit follows the OS setting; a click saves the choice. */
export const ThemeToggle: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { theme, toggle } = useTheme();
  const next = theme === 'dark' ? 'light' : 'dark';
  return (
    <button
      type="button"
      onClick={toggle}
      title={`Switch to ${next} mode`}
      aria-label={`Switch to ${next} mode`}
      className={`inline-flex items-center justify-center rounded-md p-2 text-ink-700 hover:bg-ink-100 hover:text-ink-900 focus:outline-none focus:ring-2 focus:ring-ink-400 transition-colors ${className}`}
    >
      {theme === 'dark' ? <Sun size={17} aria-hidden /> : <Moon size={17} aria-hidden />}
    </button>
  );
};
