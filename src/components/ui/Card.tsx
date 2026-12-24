import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  padding?: 'sm' | 'md' | 'lg';
}

const paddingStyles = {
  sm: 'p-5',
  md: 'p-6',
  lg: 'p-8',
};

/** Base glass surface for every boxed block on the page. */
export function Card({ children, padding = 'md', className, ...props }: CardProps) {
  return (
    <div
      className={cn('glass rounded-(--radius-lg)', paddingStyles[padding], className)}
      {...props}
    >
      {children}
    </div>
  );
}
