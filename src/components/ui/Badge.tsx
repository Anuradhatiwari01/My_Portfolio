import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface BadgeProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  /** Small colored dot before the label — use for live/status indicators (e.g. availability). */
  dot?: boolean;
  dotColor?: 'success' | 'accent';
}

/**
 * Small pill used for status/availability indicators (hero availability
 * badge, experience section "currently looking" badge). Kept generic so
 * both places share one visual treatment instead of duplicating markup.
 */
export function Badge({
  children,
  dot = false,
  dotColor = 'success',
  className,
  ...props
}: BadgeProps) {
  return (
    <div
      className={cn(
        'hud border-glass-border bg-surface text-body inline-flex items-center gap-2 rounded-(--radius-sm) border px-3 py-2 text-xs leading-relaxed shadow-[3px_3px_0_var(--color-offset)]',
        className,
      )}
      {...props}
    >
      {dot && (
        <span className="relative flex h-1.5 w-1.5 shrink-0" aria-hidden="true">
          <span
            className={cn(
              'absolute inline-flex h-full w-full animate-ping rounded-full opacity-60',
              dotColor === 'success' ? 'bg-success' : 'bg-accent',
            )}
          />
          <span
            className={cn(
              'relative inline-flex h-1.5 w-1.5 rounded-full',
              dotColor === 'success' ? 'bg-success' : 'bg-accent',
            )}
          />
        </span>
      )}
      {children}
    </div>
  );
}
