import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'outline' | 'solid' | 'ghost';
  size?: 'default' | 'sm' | 'lg';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'outline', size = 'default', type = 'button', ...props }, ref) => {
    const base =
      'inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-sans text-xs uppercase tracking-[0.18em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:pointer-events-none disabled:opacity-45';

    const variants = {
      outline: 'border border-ink/30 bg-transparent text-ink hover:bg-ink hover:text-paper',
      solid: 'border border-ink bg-ink text-paper hover:bg-transparent hover:text-ink',
      ghost: 'border border-transparent text-ink hover:text-gold',
    };

    const sizes = {
      sm: 'min-h-[38px] px-5 py-2',
      default: 'min-h-[44px] px-7 py-3',
      lg: 'min-h-[50px] px-9 py-3.5',
    };

    return (
      <button
        ref={ref}
        type={type}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';
