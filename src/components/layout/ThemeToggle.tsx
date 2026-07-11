import { useEffect, useState } from 'react';
import { FiMoon, FiSun } from 'react-icons/fi';
import { cn } from '@/lib/cn';

type Theme = 'light' | 'dark';

const STORAGE_KEY = 'portfolio-theme';

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === 'light' || stored === 'dark') return stored;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/**
 * Light/dark toggle. The rest of the site only exists as Navbar + Hero so
 * far, and both are built entirely from the semantic tokens in
 * styles/theme.css (bg-surface, text-heading, border-border...), so
 * flipping the `dark` class on <html> already renders correctly for
 * everything that exists today. As later sections are added, keep using
 * those semantic tokens rather than raw colors and this keeps working
 * with no extra wiring.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  return (
    <button
      type="button"
      onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      aria-pressed={theme === 'dark'}
      className={cn(
        'border-border text-body hover:border-accent/40 hover:text-heading flex h-9 w-9 shrink-0 items-center justify-center rounded-(--radius-md) border transition-colors duration-150',
        className,
      )}
    >
      {theme === 'dark' ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
    </button>
  );
}
