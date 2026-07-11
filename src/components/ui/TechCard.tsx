import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface TechCardProps {
  icon: ReactNode;
  label: string;
  className?: string;
}

/**
 * Single technology card. Deliberately minimal — an icon and a name,
 * nothing measuring it. No proficiency bar, percentage or star rating:
 * the claim a card like this can honestly make is "I use this," not
 * "I am 82% at this," so that's the only claim it makes.
 */
export function TechCard({ icon, label, className }: TechCardProps) {
  return (
    <div
      className={cn(
        'group border-border bg-surface flex min-w-44 shrink-0 items-center gap-3 rounded-(--radius-lg) border px-5 py-4',
        'hover:border-accent/40 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)]',
        className,
      )}
    >
      <span className="text-body/70 group-hover:text-accent text-2xl transition-colors duration-200">
        {icon}
      </span>
      <span className="text-heading text-sm font-medium">{label}</span>
    </div>
  );
}
