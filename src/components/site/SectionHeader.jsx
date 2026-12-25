import React from 'react';

export function SectionHeader({ eyebrow, title, description, rightSlot, className = 'mb-12 md:mb-14' }) {
  return (
    <div className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 ${className}`}>
      <div className="max-w-2xl">
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600 dark:text-sky-400 mb-3">
            {eyebrow}
          </p>
        )}
        <h2 className="section-heading font-display font-bold text-slate-950 dark:text-white mb-0">
          {title}
        </h2>
      </div>
      {description ? (
        <p className="text-slate-600 dark:text-slate-400 max-w-md leading-relaxed lg:text-right">
          {description}
        </p>
      ) : (
        rightSlot || null
      )}
    </div>
  );
}
