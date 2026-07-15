import type { InputHTMLAttributes } from 'react';
import { forwardRef } from 'react';
import { cn } from '@/lib/cn';

export type InputProps = InputHTMLAttributes<HTMLInputElement>;

/**
 * Base text input for the whole site. Only Contact's form uses this
 * today, but it's generic — any future form reaches for this instead of
 * a bare <input>.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      'border-border bg-surface text-heading w-full rounded-(--radius-md) border px-4 py-2.5 text-sm',
      'placeholder:text-muted focus:border-accent transition-colors duration-150 focus:outline-none',
      className,
    )}
    {...props}
  />
));

Input.displayName = 'Input';
