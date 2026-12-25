import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface SectionTitleProps {
  /** Small uppercase label above the heading, e.g. "ABOUT ME". Optional. */
  eyebrow?: string;
  /** Main heading text. Can include a <span> for accent-colored words. */
  title: ReactNode;
  /** Optional supporting copy under the heading. */
  description?: ReactNode;
  /** Left-aligns by default; set 'center' for hero-style intros. */
  align?: 'left' | 'center';
  className?: string;
}

/**
 * Consistent heading block used at the top of every page section, so
 * heading scale, eyebrow treatment and description spacing never drift
 * between sections. Sections should not hand-roll their own <h2> markup.
 */
export function SectionTitle({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: SectionTitleProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        align === 'center' ? 'items-center text-center' : 'items-start text-left',
        className,
      )}
    >
      {eyebrow && (
        <span className="hud text-accent border-glass-border bg-glass rounded-(--radius-sm) border px-2.5 py-1 text-xs">
          <span aria-hidden="true">&gt; </span>
          {eyebrow}
        </span>
      )}
      <h2 className="text-heading max-w-4xl text-[clamp(1.875rem,3vw,3rem)] leading-tight">
        {title}
      </h2>
      {description && (
        <p className="text-muted max-w-[60ch] text-sm leading-relaxed tabular-nums">
          {description}
        </p>
      )}
    </div>
  );
}
