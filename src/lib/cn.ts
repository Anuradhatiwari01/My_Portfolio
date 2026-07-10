import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merges class names, resolving conflicting Tailwind utilities (e.g.
 * `cn('p-4', condition && 'p-6')` correctly keeps only one padding value).
 * Every reusable component in components/ui accepts an optional
 * `className` prop and should merge it through this helper, never
 * concatenate strings directly.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
