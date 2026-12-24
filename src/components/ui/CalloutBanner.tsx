import type { ReactNode } from 'react';
import { Card } from './Card';
import { cn } from '@/lib/cn';

export interface CalloutBannerProps {
  icon?: ReactNode;
  children: ReactNode;
  action?: ReactNode;
  className?: string;
}

/**
 * A single-message banner with an icon, a statement, and an optional
 * action — heavier than Badge, lighter than a full section. Built for
 * Experience's "actively looking for internships" close, but generic
 * enough to reuse for any section that ends on one clear call-to-action
 * (e.g. Contact's opening line later).
 */
export function CalloutBanner({ icon, children, action, className }: CalloutBannerProps) {
  return (
    <Card
      padding="none"
      className={cn(
        'flex flex-col items-center gap-5 rounded-(--radius-xl) px-8 py-10 text-center',
        'sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:text-left',
        className,
      )}
    >
      <div className="flex flex-col items-center gap-4 sm:flex-row">
        {icon && (
          <span
            className="bg-surface text-accent flex h-12 w-12 shrink-0 items-center justify-center rounded-full"
            aria-hidden="true"
          >
            {icon}
          </span>
        )}
        <p className="text-heading text-lg font-medium">{children}</p>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Card>
  );
}
