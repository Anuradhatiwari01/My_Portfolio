import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface MarqueeProps {
  children: ReactNode;
  /** 'forward' scrolls left, 'reverse' scrolls right. */
  direction?: 'forward' | 'reverse';
  /** Seconds for one full loop — lower is faster. */
  duration?: number;
  /** Pauses the scroll while the pointer is over the row. */
  pauseOnHover?: boolean;
  className?: string;
}

/**
 * Infinite horizontal scroller — not specific to technologies, reusable
 * anywhere a continuous strip of items serves the design (logo walls,
 * quote tickers, etc). Renders its children twice back-to-back and
 * animates the track exactly -50%, which loops seamlessly regardless of
 * item count or container width, so no width measurement in JS is
 * needed. Edges fade via a mask instead of clipping abruptly.
 */
export function Marquee({
  children,
  direction = 'forward',
  duration = 34,
  pauseOnHover = true,
  className,
}: MarqueeProps) {
  return (
    <div
      className={cn(
        'marquee-group relative w-full overflow-hidden',
        '[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]',
        className,
      )}
    >
      <div
        className="marquee-track flex w-max items-center gap-5"
        data-direction={direction === 'reverse' ? 'reverse' : undefined}
        data-pause-on-hover={pauseOnHover}
        style={{ '--marquee-duration': `${duration}s` } as CSSProperties}
      >
        <div className="flex shrink-0 items-center gap-5" aria-hidden={false}>
          {children}
        </div>
        <div className="flex shrink-0 items-center gap-5" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
