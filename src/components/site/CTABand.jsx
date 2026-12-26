import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function CTABand({
  eyebrow = 'AI TRANSFORMATION PARTNER',
  title = 'Your partner for secure, governed AI transformation.',
  description = 'Share a short brief or pick a 30-minute window. You will speak directly with the architects responsible for delivery.',
  primaryLabel = 'Speak with an engineer',
  primaryTo = '/contact#book',
  secondaryLabel = 'Review engagement models',
  secondaryTo = '/how-we-engage',
  className = 'py-16 md:py-24 bg-white dark:bg-black',
}) {
  return (
    <section className={className}>
      <div className="container mx-auto px-6">
        <div className="rounded-3xl bg-[#F5F5F7] dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08] p-8 sm:p-10 md:p-14">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0066CC] dark:text-[#2997FF] mb-4">
                {eyebrow}
              </p>
              <h2 className="section-heading font-display text-[#1D1D1F] dark:text-[#F5F5F7] mb-0">
                {title}
              </h2>
            </div>

            <div className="lg:col-span-5 space-y-6">
              {description && (
                <p className="text-base text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed">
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
                    className="text-sm font-medium text-[#0066CC] dark:text-[#2997FF] hover:underline underline-offset-4 transition-colors min-h-[44px] inline-flex items-center"
                  >
                    {secondaryLabel}
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
