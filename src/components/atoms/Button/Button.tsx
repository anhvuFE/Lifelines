import { forwardRef, type ReactNode, type MouseEventHandler } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'link';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  onClick?: MouseEventHandler<HTMLButtonElement>;
  className?: string;
  children?: ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: cn(
    'bg-rust text-cream',
    'hover:bg-rust/90',
    'shadow-md',
    'hover:shadow-lg',
    'hover:-translate-y-0.5',
    'active:translate-y-0'
  ),
  secondary: cn(
    'bg-transparent text-ink',
    'border border-rust/30',
    'hover:border-rust hover:bg-rust/5'
  ),
  ghost: cn(
    'bg-transparent text-ink-faded',
    'font-serif italic',
    'hover:text-rust'
  ),
  link: cn(
    'bg-transparent text-rust',
    'underline underline-offset-4 decoration-rust/30',
    'hover:decoration-rust',
    'p-0'
  ),
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-[0.9rem]',
  lg: 'px-8 py-4 text-base',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      loading = false,
      fullWidth = false,
      disabled,
      type = 'button',
      onClick,
      className,
      children,
    },
    ref
  ) => {
    const isDisabled = disabled || loading;

    return (
      <motion.button
        ref={ref}
        type={type}
        onClick={onClick}
        className={cn(
          'inline-flex items-center justify-center gap-2',
          'font-sans font-medium tracking-wide',
          'rounded',
          'transition-all duration-400 ease-out',
          'focus:outline-none focus-visible:ring-1 focus-visible:ring-rust focus-visible:ring-offset-2',
          variantStyles[variant],
          variant !== 'link' && sizeStyles[size],
          fullWidth && 'w-full',
          isDisabled && 'opacity-50 cursor-not-allowed pointer-events-none',
          className
        )}
        disabled={isDisabled}
        whileTap={!isDisabled ? { scale: 0.98 } : undefined}
      >
        {loading && (
          <svg
            className="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="3"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
        )}
        {children}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';
