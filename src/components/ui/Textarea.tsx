import type { TextareaHTMLAttributes } from 'react';
import { forwardRef } from 'react';
import { cn } from '@/lib/cn';

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>;

/** Same visual language as Input, for the one multi-line field a contact form needs. */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        'border-border bg-surface text-heading w-full resize-none rounded-(--radius-md) border px-4 py-2.5 text-sm',
        'placeholder:text-muted focus:border-accent transition-colors duration-150 focus:outline-none',
        className,
      )}
      {...props}
    />
  ),
);

Textarea.displayName = 'Textarea';
