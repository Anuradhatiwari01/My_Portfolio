import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface TagProps {
  children: ReactNode;
  className?: string;
}

/**
 * Small neutral chip for tech-stack labels on a card (as opposed to
 * Badge, which is for status/availability pills with a dot indicator).
 * Kept plain on purpose — three or four of these sit side by side on a
 * ProjectCard, so they stay quiet rather than competing with the title.
 */
export function Tag({ children, className }: TagProps) {
  return (
    <span
      className={cn(
        'border-border text-body rounded-(--radius-sm) border px-2.5 py-1 text-xs font-medium',
        className,
      )}
    >
      {children}
    </span>
  );
}
