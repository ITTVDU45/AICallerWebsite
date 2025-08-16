import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';

const buttonStyles = cva(
  'inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-medium transition-colors focus-ring',
  {
    variants: {
      variant: {
        primary: 'bg-brand-500 text-black hover:bg-brand-400',
        secondary: 'bg-white/10 text-white hover:bg-white/20',
        ghost: 'bg-transparent text-white hover:bg-white/10'
      },
      size: {
        md: 'h-11',
        lg: 'h-12'
      }
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md'
    }
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonStyles> {
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, isLoading, children, ...props }, ref) => {
    return (
      <button ref={ref} className={buttonStyles({ variant, size, className })} {...props}>
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';

export const Card: React.FC<React.PropsWithChildren<{ className?: string }>> = ({ children, className }) => (
  <div className={`glass rounded-2xl shadow-soft ${className ?? ''}`}>{children}</div>
);

export const Pill: React.FC<React.PropsWithChildren<{ className?: string }>> = ({ children, className }) => (
  <span className={`inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs ${className ?? ''}`}>
    {children}
  </span>
);


