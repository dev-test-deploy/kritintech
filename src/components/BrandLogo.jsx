import React, { useId } from 'react';
import { cn } from '@/lib/utils';

const SIZE_CLASSES = {
  sm: { icon: 'w-7 h-7', text: 'text-[17px]', gap: 'gap-2' },
  md: { icon: 'w-8 h-8 md:w-9 md:h-9', text: 'text-[19px] md:text-[21px]', gap: 'gap-2.5' },
  lg: { icon: 'w-11 h-11', text: 'text-[26px]', gap: 'gap-3' },
};

export function BrandLogo({ variant = 'light', size = 'md', className = '' }) {
  const uid = useId().replace(/:/g, '');
  const bgId = `kt-bg-${uid}`;
  const wingId = `kt-wing-${uid}`;
  const isDark = variant === 'dark';
  const sz = SIZE_CLASSES[size] || SIZE_CLASSES.md;

  return (
    <span className={cn('inline-flex items-center select-none leading-none', sz.gap, className)}>
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(sz.icon, 'shrink-0 rounded-[9px]')}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={bgId} x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isDark ? '#1E293B' : '#0F172A'} />
            <stop offset="100%" stopColor={isDark ? '#0B1220' : '#1E293B'} />
          </linearGradient>
          <linearGradient id={wingId} x1="16" y1="19" x2="30" y2="9" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
        <rect
          x="0.5"
          y="0.5"
          width="39"
          height="39"
          rx="9.5"
          fill={`url(#${bgId})`}
          stroke={isDark ? 'rgba(148,163,184,0.28)' : 'rgba(15,23,42,0.08)'}
        />
        <rect x="10.4" y="9.5" width="4.8" height="21" rx="1.2" fill="#FFFFFF" />
        <path d="M24.6 9.5H29.8L21.2 19.2H16.6L24.6 9.5Z" fill={`url(#${wingId})`} />
        <path d="M16.6 20.8H21.2L29.8 30.5H24.6L16.6 20.8Z" fill="#FFFFFF" />
      </svg>
      <span
        className={cn(
          'font-sans tracking-[-0.03em] whitespace-nowrap',
          sz.text,
          isDark ? 'text-white' : 'text-slate-900'
        )}
      >
        <span className="font-bold">Kritin</span>
        <span className={cn('font-semibold', isDark ? 'text-blue-400' : 'text-blue-600')}>Tech</span>
      </span>
    </span>
  );
}
