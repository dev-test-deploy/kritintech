import React, { useId } from 'react';
import { cn } from '@/lib/utils';

const SIZE_CLASSES = {
  sm: { icon: 'w-7 h-7', text: 'text-[17px]', gap: 'gap-2' },
  md: { icon: 'w-8 h-8 md:w-9 md:h-9', text: 'text-[19px] md:text-[21px]', gap: 'gap-2.5' },
  lg: { icon: 'w-11 h-11', text: 'text-[26px]', gap: 'gap-3' },
};

export function BrandLogo({ variant = 'light', size = 'md', className = '' }) {
  const uid = useId().replace(/:/g, '');
  const verifyGradId = `kt-verify-${uid}`;
  const isDark = variant === 'dark';
  const sz = SIZE_CLASSES[size] || SIZE_CLASSES.md;
  const stemColor = isDark ? '#FFFFFF' : '#0F172A';
  const legColor = isDark ? '#E2E8F0' : '#0F172A';

  return (
    <span className={cn('inline-flex items-center select-none leading-none', sz.gap, className)}>
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(sz.icon, 'shrink-0')}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={verifyGradId} x1="14" y1="22" x2="34" y2="6" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isDark ? '#3B82F6' : '#2563EB'} />
            <stop offset="55%" stopColor="#0EA5E9" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>
        </defs>
        {/* Left pillar: stability & craftsmanship ("Kritin") */}
        <rect x="5.2" y="5" width="5.6" height="30" rx="2.2" fill={stemColor} />
        {/* Upper ascending checkmark: zero-defect QA + forward AI velocity */}
        <path
          d="M15.8 16.4L19.8 20.6L32 7.6"
          stroke={`url(#${verifyGradId})`}
          strokeWidth="5.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Lower precision leg: completes the architectural K */}
        <path
          d="M23.8 25.8L32 32.3"
          stroke={legColor}
          strokeWidth="5.4"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={cn(
          'font-sans tracking-[-0.025em] whitespace-nowrap',
          sz.text,
          isDark ? 'text-white' : 'text-slate-900'
        )}
      >
        <span className="font-extrabold">Kritin</span>{' '}
        <span className={cn('font-semibold', isDark ? 'text-blue-400' : 'text-blue-600')}>Tech</span>
      </span>
    </span>
  );
}
