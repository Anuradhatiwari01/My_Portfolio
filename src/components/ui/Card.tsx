import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  /** Adds a hover elevation/border shift — use for clickable/project cards, not static ones. */
  interactive?: boolean;
  padding?: 'sm' | 'md' | 'lg';
}

const paddingStyles = {
  sm: 'p-5',
  md: 'p-6',
  lg: 'p-8',
};

/**
 * Base surface for anything boxed: skill cards, project cards, stat tiles,
 * the featured-project panel. One shadow scale (--shadow-card) and one
 * border color keep every card on the page visually consistent, so
 * elevation always reads as intentional hierarchy rather than noise.
 */
export function Card({
  children,
  interactive = false,
  padding = 'md',
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'border-border bg-surface rounded-(--radius-lg) border shadow-[var(--shadow-card)]',
        paddingStyles[padding],
        interactive &&
          'hover:border-accent/30 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)]',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
