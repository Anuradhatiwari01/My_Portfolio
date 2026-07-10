import type { ElementType, ComponentPropsWithoutRef, ReactNode } from 'react';
import { cn } from '@/lib/cn';

type ContainerProps<T extends ElementType> = {
  /** Render as a different element/tag, e.g. `as="section"`. Defaults to 'div'. */
  as?: T;
  children: ReactNode;
  className?: string;
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'children' | 'className'>;

/**
 * Horizontal max-width + gutter wrapper used by every section on the page.
 * Keeping this in one place means the content measure (--container-content,
 * currently 72rem / 1152px) only ever needs to change once.
 *
 * Gutters scale with viewport: tighter on mobile, generous on desktop —
 * this is what gives the page an "Apple/Linear" feel instead of content
 * slamming into the edge of the screen.
 */
export function Container<T extends ElementType = 'div'>({
  as,
  children,
  className,
  ...props
}: ContainerProps<T>) {
  const Component = as || 'div';

  return (
    <Component
      className={cn('mx-auto w-full max-w-(--container-content) px-6 sm:px-8 lg:px-10', className)}
      {...props}
    >
      {children}
    </Component>
  );
}
