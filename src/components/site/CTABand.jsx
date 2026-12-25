import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function CTABand({
  eyebrow = 'NEXT STEP',
  title = 'Scope a technical review with our principal engineers.',
  description = 'Share a short brief or pick a 30-minute window. You will speak directly with the architects responsible for delivery.',
  primaryLabel = 'Speak with an engineer',
  primaryTo = '/contact#book',
  secondaryLabel = 'Review engagement models',
  secondaryTo = '/how-we-engage',
  className = 'py-16 md:py-24 bg-[#F6F6F4] dark:bg-[#11141B] border-t border-slate-200 dark:border-white/10',
}) {
  return (
    <section className={className}>
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400 mb-4">
              / {eyebrow}
            </p>
            <h2 className="section-heading font-display text-[#111317] dark:text-white mb-0">
              {title}
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-6">
            {description && (
              <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                {description}
              </p>
            )}
            <div className="flex flex-wrap items-center gap-5">
              <Button asChild size="lg">
                <Link to={primaryTo}>
                  {primaryLabel}
                  <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                </Link>
              </Button>
              {secondaryLabel && secondaryTo && (
                <Link
                  to={secondaryTo}
                  className="text-sm font-medium text-[#111317] dark:text-white underline underline-offset-4 decoration-slate-400 hover:decoration-[#111317] dark:hover:decoration-white transition-colors min-h-[44px] inline-flex items-center"
                >
                  {secondaryLabel}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
