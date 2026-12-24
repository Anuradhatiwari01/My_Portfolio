import type { PointerEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { HTMLMotionProps } from 'framer-motion';
import { EASE } from '@/animations/variants';
import { cn } from '@/lib/cn';

export interface CardProps extends HTMLMotionProps<'div'> {
  padding?: 'none' | 'md' | 'lg';
}

const paddingStyles = {
  none: '',
  md: 'p-6',
  lg: 'p-8',
};

/** Feeds the cursor position to the CSS spotlight (see `spotlight` in theme.css). */
function trackCursor(event: PointerEvent<HTMLDivElement>) {
  const card = event.currentTarget;
  const box = card.getBoundingClientRect();
  card.style.setProperty('--x', `${event.clientX - box.left}px`);
  card.style.setProperty('--y', `${event.clientY - box.top}px`);
}

/** Every boxed block: glass surface, reveal on scroll, lift and spotlight on hover. */
export function Card({ padding = 'md', className, ...props }: CardProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, ease: EASE }}
      onPointerMove={trackCursor}
      className={cn('glass spotlight rounded-(--radius-lg)', paddingStyles[padding], className)}
      {...props}
    />
  );
}
