import React from 'react';

export function SectionHeader({ index, eyebrow, title, description, rightSlot, className = 'mb-10 md:mb-12' }) {
  return (
    <div className={`grid lg:grid-cols-12 gap-6 lg:items-end ${className}`}>
      <div className="lg:col-span-7">
        {(index || eyebrow) && (
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0066CC] dark:text-[#2997FF] mb-3">
            {eyebrow || index}
          </p>
        )}
        <h2 className="section-heading font-display text-[#1D1D1F] dark:text-[#F5F5F7] mb-0">
          {title}
        </h2>
      </div>
      <div className="lg:col-span-5 lg:text-right">
        {description ? (
          <p className="text-sm sm:text-base text-[#6E6E73] dark:text-[#A1A1A6] max-w-md lg:ml-auto leading-relaxed">
            {description}
          </p>
        ) : (
          rightSlot || null
        )}
      </div>
    </div>
  );
}
