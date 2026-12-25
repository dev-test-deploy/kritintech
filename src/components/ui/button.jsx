import React from 'react';
import { cn } from '@/lib/utils';

const variantClasses = {
  default:
    'bg-slate-950 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200',
  accent: 'bg-blue-600 text-white hover:bg-blue-700',
  destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
  outline:
    'border border-slate-200 bg-white text-slate-900 hover:bg-slate-50 hover:border-slate-300 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10',
  secondary:
    'bg-slate-100 text-slate-900 hover:bg-slate-200/80 dark:bg-white/10 dark:text-white dark:hover:bg-white/15',
  ghost:
    'text-slate-700 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white',
  link: 'text-blue-600 dark:text-sky-400 underline-offset-4 hover:underline',
};

const sizeClasses = {
  default: 'min-h-[2.75rem] px-5 py-2.5',
  sm: 'min-h-[2.25rem] rounded-full px-3.5 py-1.5 text-xs',
  lg: 'min-h-[3.125rem] rounded-full px-7 py-3 text-sm sm:text-base',
  icon: 'h-10 w-10',
};

export const Button = React.forwardRef(
  ({ className, variant = 'default', size = 'default', asChild = false, children, ...props }, ref) => {
    const classes = cn(
      'inline-flex items-center justify-center rounded-full text-sm font-semibold ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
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
