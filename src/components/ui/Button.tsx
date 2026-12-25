import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode, Ref } from 'react';
import { forwardRef } from 'react';
import { cn } from '@/lib/cn';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface SharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Icon rendered before the label, e.g. <FiArrowRight /> from react-icons. */
  icon?: ReactNode;
  /** Places the icon after the label instead of before it. */
  iconPosition?: 'left' | 'right';
}

export type ButtonProps = SharedProps &
  (
    | ({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>)
    | ({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>)
  );

const baseStyles =
  'inline-flex items-center justify-center gap-2 rounded-(--radius-md) font-mono font-bold ' +
  'disabled:pointer-events-none disabled:opacity-50 ' +
  'whitespace-nowrap';

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'tactile bg-accent text-surface hover:bg-accent-hover',
  secondary: 'glass tactile text-heading hover:border-accent/60 hover:bg-accent-light',
  ghost:
    'text-body hover:text-heading hover:bg-accent-light bg-transparent transition-colors duration-150',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-base',
};

/**
 * Base interactive control for the whole site (CTAs, nav actions, form
 * submit). Every visual variant a portfolio needs — solid, outlined, and
 * text-only — is covered here so no page should write its own button/link
 * styling from scratch.
 *
 * Polymorphic: pass `href` to render an <a> (e.g. an anchor-scroll CTA
 * like "Explore Projects"); omit it to render a <button> (e.g. "Download
 * Resume", which opens a file via onClick). Both share one visual API.
 */
export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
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
    const classes = cn(baseStyles, variantStyles[variant], sizeStyles[size], className);
    const content = (
      <>
        {icon && iconPosition === 'left' && <span className="shrink-0">{icon}</span>}
        {children}
        {icon && iconPosition === 'right' && <span className="shrink-0">{icon}</span>}
      </>
    );

    if (props.href !== undefined) {
      return (
        <a ref={ref as Ref<HTMLAnchorElement>} className={classes} {...props}>
          {content}
        </a>
      );
    }

    return (
      <button ref={ref as Ref<HTMLButtonElement>} className={classes} {...props}>
        {content}
      </button>
    );
  },
);

Button.displayName = 'Button';
