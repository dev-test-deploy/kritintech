import React from 'react';
import { cn } from '@/lib/utils';

const variantClasses = {
  default:
    'bg-[#1D1D1F] text-white hover:bg-[#333336] dark:bg-[#F5F5F7] dark:text-[#1D1D1F] dark:hover:bg-white',
  accent: 'bg-[#0071E3] text-white hover:bg-[#0077ED]',
  destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
  outline:
    'border border-black/15 bg-transparent text-[#1D1D1F] hover:bg-black/[0.04] dark:border-white/20 dark:bg-transparent dark:text-[#F5F5F7] dark:hover:bg-white/10',
  secondary:
    'bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#EAEAEF] dark:bg-white/10 dark:text-white dark:hover:bg-white/15',
  ghost:
    'text-[#1D1D1F]/80 hover:bg-black/[0.04] hover:text-[#1D1D1F] dark:text-[#A1A1A6] dark:hover:bg-white/10 dark:hover:text-white',
  link: 'text-[#0071E3] dark:text-[#2997FF] hover:underline underline-offset-4 px-0',
};

const sizeClasses = {
  default: 'min-h-[2.75rem] px-5 py-2.5',
  sm: 'min-h-[2.375rem] px-3.5 py-1.5 text-xs',
  lg: 'min-h-[3rem] px-6 py-3 text-sm sm:text-[15px]',
  icon: 'h-10 w-10',
};

export const Button = React.forwardRef(
  ({ className, variant = 'default', size = 'default', asChild = false, children, ...props }, ref) => {
    const classes = cn(
      'inline-flex items-center justify-center rounded-full text-sm font-medium tracking-[-0.01em] ring-offset-background transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
      variantClasses[variant] || variantClasses.default,
      sizeClasses[size] || sizeClasses.default,
      className
    );

    if (asChild && React.isValidElement(children)) {
      return React.cloneElement(children, {
        className: cn(classes, children.props.className),
        ref,
        ...props,
      });
    }

    return (
      <button className={classes} ref={ref} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
