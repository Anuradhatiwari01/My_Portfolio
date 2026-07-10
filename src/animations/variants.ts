import type { Variants } from 'framer-motion';

/**
 * Shared Framer Motion variants. Centralizing these keeps motion consistent
 * (same easing/duration vocabulary everywhere) and gives every section a
 * single place to opt into `useReducedMotion` handling later.
 *
 * Keep durations short and easing subtle — the brief calls for no flashy
 * animation, so these are meant for restrained fades/slides only.
 */

export const EASE = [0.22, 1, 0.36, 1] as const;

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.4, ease: EASE },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};
