import { useEffect, useState } from 'react';

/**
 * Tracks vertical scroll position. Intended for later use by the sticky
 * header (e.g. adding a border/shadow once the page scrolls past a
 * threshold) — not used by anything yet in Phase 1.
 */
export function useScrollPosition(threshold = 8) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return scrolled;
}
