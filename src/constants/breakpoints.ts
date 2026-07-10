/**
 * Mirrors the --breakpoint-* tokens in styles/theme.css, for the rare case
 * a component needs a breakpoint value in JS (e.g. with useMediaQuery).
 * Layout/styling itself should always use Tailwind's responsive prefixes
 * (sm:, md:, lg:...) rather than these constants.
 */
export const BREAKPOINTS = {
  xs: '30rem',
  sm: '40rem',
  md: '48rem',
  lg: '64rem',
  xl: '80rem',
  '2xl': '96rem',
} as const;
