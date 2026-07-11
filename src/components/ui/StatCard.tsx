import type { ReactNode } from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import { cn } from '@/lib/cn';

export interface StatCardProps {
  icon: ReactNode;
  value: string;
  label: string;
  detail?: string;
  href?: string;
  linkLabel?: string;
  className?: string;
}

/**
 * A single headline-number card: icon, big value, label, optional detail
 * line and outbound link. Generic beyond coding stats — reusable for any
 * "here's a number that backs up a claim" moment (this section's
 * LeetCode/GitHub/PR counts today).
 */
export function StatCard({
  icon,
  value,
  label,
  detail,
  href,
  linkLabel,
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        'group border-border bg-surface flex h-full flex-col justify-between gap-6 rounded-(--radius-lg) border p-6',
        'hover:border-accent/40 transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]',
        className,
      )}
    >
      <span className="text-accent text-2xl" aria-hidden="true">
        {icon}
      </span>

      <div>
        <p className="text-heading text-3xl font-semibold">{value}</p>
        <p className="text-heading/80 mt-1 text-sm font-medium">{label}</p>
        {detail && <p className="text-body mt-2 text-sm leading-relaxed">{detail}</p>}
      </div>

      {href && (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent hover:text-accent-hover inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
        >
          {linkLabel ?? 'View Profile'}
          <FiArrowUpRight
            className="transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      )}
    </div>
  );
}
