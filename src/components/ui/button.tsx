import { clsx } from 'clsx';
import { type ComponentProps } from 'react';

import { AppLink, type AppLinkProps } from './app-link';

export type ButtonVariant =
  'primary' | 'strong' | 'accent' | 'secondary' | 'ghost' | 'inverse' | 'outline-inverse';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonStyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  /** Let a long label wrap onto two lines on narrow screens instead of overflowing. */
  wrap?: boolean;
}

const baseClasses =
  'inline-flex items-center justify-center gap-2 rounded-control transition duration-fast ease-standard active:scale-95 disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50';

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-active',
  strong: 'bg-primary-strong text-primary-foreground hover:bg-primary active:bg-primary',
  accent: 'bg-accent text-accent-foreground hover:bg-primary-strong active:bg-primary-strong',
  secondary:
    'bg-secondary text-secondary-foreground hover:bg-secondary-hover active:bg-secondary-active',
  ghost: 'bg-transparent text-heading hover:bg-secondary active:bg-secondary-hover',
  /** White button for dark bars (e.g. the header top bar). */
  inverse: 'bg-surface text-primary-strong hover:bg-secondary active:bg-secondary-hover',
  /** Outlined white button for dark panels. */
  'outline-inverse':
    'border border-border-inverse bg-transparent text-heading-inverse hover:bg-surface/10 active:bg-surface/20',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-label-large',
  md: 'h-11 px-5 text-body-large',
  lg: 'h-12 px-6 text-body-large',
};

// Same sizes as a minimum height, for labels that may wrap.
const wrapSizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-9 px-4 py-1.5 text-label-large',
  md: 'min-h-11 px-5 py-2 text-body-large',
  lg: 'min-h-12 px-6 py-2.5 text-body-large',
};

/** Shared class builder so `<Button>` and `<ButtonLink>` always look identical. */
export function buttonClassName(
  { variant = 'primary', size = 'md', fullWidth = false, wrap = false }: ButtonStyleProps = {},
  className?: string,
): string {
  return clsx(
    baseClasses,
    variantClasses[variant],
    wrap ? ['text-center', wrapSizeClasses[size]] : ['whitespace-nowrap', sizeClasses[size]],
    fullWidth && 'w-full',
    className,
  );
}

export type ButtonProps = ComponentProps<'button'> & ButtonStyleProps;

export function Button({
  variant,
  size,
  fullWidth,
  wrap,
  className,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClassName({ variant, size, fullWidth, wrap }, className)}
      {...props}
    />
  );
}

export type ButtonLinkProps = AppLinkProps & ButtonStyleProps;

/** A link styled as a button. Use for navigation; use `<Button>` for actions. */
export function ButtonLink({
  variant,
  size,
  fullWidth,
  wrap,
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <AppLink
      className={buttonClassName({ variant, size, fullWidth, wrap }, className)}
      {...props}
    />
  );
}
