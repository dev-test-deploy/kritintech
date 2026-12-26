import React from 'react';
import { cn } from '@/lib/utils';

export const Input = React.forwardRef(({ className, type = 'text', ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        'flex h-11 w-full rounded-xl border border-black/15 dark:border-white/15 bg-white dark:bg-[#161617] px-3.5 py-2 text-sm text-[#1D1D1F] dark:text-[#F5F5F7] ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-[#6E6E73] dark:placeholder:text-[#A1A1A6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:border-[#0071E3] disabled:cursor-not-allowed disabled:opacity-50 transition-colors',
        className
      )}
      ref={ref}
      {...props}
    />
  );
});

Input.displayName = 'Input';
