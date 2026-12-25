import React from 'react';
import { motion } from 'framer-motion';

export function PageHero({
  eyebrow,
  title,
  description,
  actions,
  metrics,
  align = 'center',
  dotColor = 'bg-blue-600',
  children,
  className = '',
}) {
  const isCenter = align === 'center';

  return (
    <section
      className={`relative pt-14 pb-12 md:pt-20 md:pb-16 hero-canvas-light overflow-hidden border-b border-slate-200/70 dark:border-white/10 ${className}`}
    >
      <div className="absolute inset-0 hero-grid-hairline pointer-events-none" aria-hidden="true" />
      <div className={`container relative z-10 mx-auto px-6 ${isCenter ? 'max-w-4xl text-center' : 'max-w-6xl text-left'}`}>
        {eyebrow && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className={`inline-flex items-center gap-2 rounded-full border border-slate-200/90 dark:border-white/15 bg-white/90 dark:bg-white/5 px-4 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 shadow-soft mb-6 ${
              isCenter ? '' : ''
            }`}
          >
            <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${dotColor}`} aria-hidden="true" />
            <span>{eyebrow}</span>
          </motion.div>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.04 }}
          className="hero-display font-display font-extrabold text-slate-950 dark:text-white mb-5"
        >
          {title}
        </motion.h1>

        {description && (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className={`text-base sm:text-xl text-slate-600 dark:text-slate-300 leading-relaxed font-normal ${
              isCenter ? 'max-w-2xl mx-auto' : 'max-w-3xl'
            } ${actions ? 'mb-9' : ''}`}
          >
            {description}
          </motion.p>
        )}

        {actions && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className={`flex flex-col sm:flex-row items-center gap-3.5 ${
              isCenter ? 'justify-center' : 'justify-start'
            }`}
          >
            {actions}
          </motion.div>
        )}

        {Array.isArray(metrics) && metrics.length > 0 && (
          <div className="mt-12 pt-9 border-t border-slate-200/80 dark:border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            {metrics.map((m) => (
              <div key={m.label}>
                <div className="font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white tracking-tight tabular-nums">
                  {m.value}
                </div>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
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
