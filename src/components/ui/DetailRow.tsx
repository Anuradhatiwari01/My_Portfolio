import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface DetailRowProps {
  label: string;
  children: ReactNode;
  className?: string;
}

/**
 * Label-left, content-right row with a hairline top border — the same
 * pattern Apple's tech-specs pages use. Reusable anywhere a section needs
 * a spec-sheet list instead of a wall of paragraphs (Featured Project's
 * Problem/Solution/Architecture/... today; Experience or Engineering
 * detail lists later).
 */
export function DetailRow({ label, children, className }: DetailRowProps) {
  return (
    <div
      className={cn(
        'border-border grid grid-cols-1 gap-3 border-t py-10 md:grid-cols-[12rem_1fr] md:gap-12',
        className,
      )}
    >
      <span className="text-muted text-xs font-semibold tracking-[0.14em] uppercase">{label}</span>
      <div className="text-body max-w-2xl text-base leading-relaxed">{children}</div>
    </div>
  );
}
