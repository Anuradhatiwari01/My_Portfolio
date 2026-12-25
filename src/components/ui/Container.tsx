import type { ElementType, ComponentPropsWithoutRef, ReactNode } from 'react';
import { cn } from '@/lib/cn';

type ContainerProps<T extends ElementType> = {
  /** Render as a different element/tag, e.g. `as="section"`. Defaults to 'div'. */
  as?: T;
  children: ReactNode;
  className?: string;
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'children' | 'className'>;

/** Full-width band with fluid side padding; long text sets its own max width. */
export function Container<T extends ElementType = 'div'>({
  as,
  children,
  className,
  ...props
}: ContainerProps<T>) {
  const Component = as || 'div';

  return (
    <Component className={cn('w-full px-[clamp(1rem,4vw,4rem)]', className)} {...props}>
      {children}
    </Component>
  );
}
