import React from 'react';
import { motion } from 'framer-motion';

export function PageHero({
  eyebrow,
  title,
  description,
  actions,
  metrics,
  align = 'center',
  children,
  className = '',
}) {
  const isCenter = align === 'center';

  return (
    <section
      className={`relative overflow-hidden pt-14 pb-14 md:pt-20 md:pb-20 bg-white dark:bg-black border-b border-black/[0.06] dark:border-white/[0.08] ${className}`}
    >
      {/* Subtle Apple studio radial light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(0,113,227,0.07),transparent_70%)] dark:bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(41,151,255,0.14),transparent_70%)]"
      />

      <div className={`container relative mx-auto px-6 ${isCenter ? 'max-w-5xl text-center' : 'text-left'}`}>
        {eyebrow && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className={isCenter ? 'flex justify-center mb-6' : 'mb-5'}
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5F5F7] dark:bg-[#161617] border border-black/[0.07] dark:border-white/[0.10]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0071E3] dark:bg-[#2997FF]" aria-hidden="true" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0066CC] dark:text-[#2997FF]">
                {eyebrow}
              </span>
            </span>
          </motion.div>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.04 }}
          className={`hero-display font-display text-[#1D1D1F] dark:text-[#F5F5F7] mb-5 ${
            isCenter ? 'max-w-4xl mx-auto' : 'max-w-4xl'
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
                isCenter ? 'mb-0' : 'lg:col-span-7 mb-0'
              }`}
            >
              {description}
            </motion.p>

            {!isCenter && actions && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.12 }}
                className="flex flex-wrap items-center gap-3.5 lg:col-span-5 lg:justify-end"
              >
                {actions}
              </motion.div>
            )}
          </div>
        )}

        {isCenter && actions && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.12 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            {actions}
          </motion.div>
        )}

        {!isCenter && !description && actions && (
          <div className="flex flex-wrap items-center gap-3.5 mt-6 justify-start">
            {actions}
          </div>
        )}

        {Array.isArray(metrics) && metrics.length > 0 && (
          <div className="max-w-5xl mx-auto mt-12 pt-8 border-t border-black/[0.06] dark:border-white/[0.08] grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 text-left">
            {metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl bg-[#F5F5F7] dark:bg-[#161617] border border-black/[0.05] dark:border-white/[0.08] p-5"
              >
                <div className="font-display text-2xl sm:text-3xl font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] tracking-tight tabular-nums">
                  {m.value}
                </div>
                <p className="text-xs sm:text-sm text-[#6E6E73] dark:text-[#A1A1A6] mt-1 leading-relaxed mb-0">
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
