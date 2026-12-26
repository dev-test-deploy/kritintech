import React from 'react';
import { motion } from 'framer-motion';

export function PageHero({
  eyebrow,
  title,
  description,
  actions,
  metrics,
  align = 'left',
  children,
  className = '',
}) {
  const isCenter = align === 'center';

  return (
    <section
      className={`relative pt-14 pb-12 md:pt-20 md:pb-16 bg-white dark:bg-black border-b border-black/[0.06] dark:border-white/[0.08] ${className}`}
    >
      <div className={`container mx-auto px-6 ${isCenter ? 'max-w-4xl text-center' : 'text-left'}`}>
        {eyebrow && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0066CC] dark:text-[#2997FF] mb-4"
          >
            {eyebrow}
          </motion.p>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.04 }}
          className={`hero-display font-display text-[#1D1D1F] dark:text-[#F5F5F7] mb-6 ${
            isCenter ? 'mx-auto' : 'max-w-4xl'
          }`}
        >
          {title}
        </motion.h1>

        {description && (
          <div className={isCenter ? 'max-w-2xl mx-auto' : 'grid lg:grid-cols-12 gap-8 items-end'}>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className={`text-base sm:text-lg text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed font-normal ${
                isCenter ? (actions ? 'mb-8' : '') : 'lg:col-span-7 mb-0'
              }`}
            >
              {description}
            </motion.p>

            {actions && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.12 }}
                className={`flex flex-wrap items-center gap-3.5 ${
                  isCenter ? 'justify-center' : 'lg:col-span-5 lg:justify-end'
                }`}
              >
                {actions}
              </motion.div>
            )}
          </div>
        )}

        {!description && actions && (
          <div className={`flex flex-wrap items-center gap-3.5 mt-6 ${isCenter ? 'justify-center' : 'justify-start'}`}>
            {actions}
          </div>
        )}

        {Array.isArray(metrics) && metrics.length > 0 && (
          <div className="mt-12 pt-8 border-t border-black/[0.06] dark:border-white/[0.08] grid grid-cols-2 lg:grid-cols-4 gap-5 text-left">
            {metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl bg-[#F5F5F7] dark:bg-[#161617] border border-black/[0.05] dark:border-white/[0.08] p-5"
              >
                <div className="font-display text-2xl sm:text-3xl font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] tracking-tight tabular-nums">
                  {m.value}
                </div>
                <p className="text-xs sm:text-sm text-[#6E6E73] dark:text-[#A1A1A6] mt-1 leading-relaxed">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        )}

        {children}
      </div>
    </section>
  );
}
