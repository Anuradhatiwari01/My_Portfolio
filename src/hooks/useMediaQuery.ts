import { useSyncExternalStore } from 'react';

/**
 * Subscribes to a CSS media query and returns whether it currently matches.
 * Prefer Tailwind responsive classes for layout; reach for this only when
 * a decision has to be made in JS (e.g. swapping a component, not just
 * its styling).
 *
 * Built on useSyncExternalStore — the React-recommended primitive for
 * subscribing to state that lives outside React (here, matchMedia) — so
 * there's no effect-then-setState render cascade to worry about.
 *
 * @example
 * const isDesktop = useMediaQuery('(min-width: 64rem)');
 */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mediaQueryList = window.matchMedia(query);
      mediaQueryList.addEventListener('change', onChange);
      return () => mediaQueryList.removeEventListener('change', onChange);
    },
    () => window.matchMedia(query).matches,
    () => false, // server snapshot — no matchMedia during SSR/build
  );
}
