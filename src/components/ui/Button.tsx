import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';
import { cn } from '@/lib/cn';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Icon rendered before the label, e.g. <FiArrowRight /> from react-icons. */
  icon?: ReactNode;
  /** Places the icon after the label instead of before it. */
  iconPosition?: 'left' | 'right';
}

const baseStyles =
  'inline-flex items-center justify-center gap-2 rounded-(--radius-md) font-medium ' +
  'transition-colors duration-150 ease-out disabled:pointer-events-none disabled:opacity-50 ' +
  'whitespace-nowrap';

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-white hover:bg-accent-hover',
  secondary:
    'bg-surface text-heading border border-border hover:border-accent/40 hover:bg-accent-light',
  ghost: 'bg-transparent text-body hover:text-heading hover:bg-accent-light',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-base',
};

/**
 * Base interactive control for the whole site (CTAs, form submit, nav
 * actions). Every visual variant Amazon/Linear-style products need —
 * solid, outlined, and text-only — is covered here so no page should ever
 * write its own <button> styling from scratch.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      icon,
      iconPosition = 'right',
      className,
      children,
      ...props
    },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
        {...props}
      >
        {icon && iconPosition === 'left' && <span className="shrink-0">{icon}</span>}
        {children}
        {icon && iconPosition === 'right' && <span className="shrink-0">{icon}</span>}
      </button>
    );
  },
);

Button.displayName = 'Button';
