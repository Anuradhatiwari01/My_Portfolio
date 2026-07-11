import { useEffect } from 'react';

/**
 * Locks page scroll while `locked` is true. Used by the mobile nav overlay
 * so the page behind it doesn't scroll while it's open; safe to reuse for
 * any future modal/drawer.
 */
export function useLockBodyScroll(locked: boolean) {
  useEffect(() => {
    if (!locked) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [locked]);
}
