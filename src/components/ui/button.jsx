import React from 'react';
import { cn } from '@/lib/utils';

const variantClasses = {
  default:
    'bg-[#111317] text-white hover:bg-[#262B35] dark:bg-[#F3F4F6] dark:text-[#0A0C10] dark:hover:bg-white',
  accent: 'bg-blue-600 text-white hover:bg-blue-700',
  destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
  outline:
    'border border-slate-300 bg-transparent text-[#111317] hover:bg-slate-100 hover:border-slate-400 dark:border-white/20 dark:bg-transparent dark:text-white dark:hover:bg-white/10',
  secondary:
    'bg-[#EFEFEC] text-[#111317] hover:bg-[#E5E5E0] dark:bg-white/10 dark:text-white dark:hover:bg-white/15',
  ghost:
    'text-slate-700 hover:bg-slate-100 hover:text-[#111317] dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white',
  link: 'text-[#111317] dark:text-white underline underline-offset-4 decoration-slate-400 hover:decoration-[#111317] dark:hover:decoration-white px-0',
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
      'inline-flex items-center justify-center rounded-[4px] text-sm font-medium tracking-[-0.01em] ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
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
