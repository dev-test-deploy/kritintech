import React from 'react';

export function SectionHeader({ index, eyebrow, title, description, rightSlot, className = 'mb-10 md:mb-12' }) {
  return (
    <div className={`grid lg:grid-cols-12 gap-6 lg:items-end ${className}`}>
      <div className="lg:col-span-7">
        {(index || eyebrow) && (
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400 mb-3">
            {index ? `${index}` : ''}
            {index && eyebrow ? '  —  ' : ''}
            {eyebrow || ''}
          </p>
        )}
        <h2 className="section-heading font-display text-[#111317] dark:text-white mb-0">
          {title}
        </h2>
      </div>
      <div className="lg:col-span-5 lg:text-right">
        {description ? (
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-md lg:ml-auto leading-relaxed">
            {description}
          </p>
        ) : (
          rightSlot || null
        )}
      </div>
    </div>
  );
}
