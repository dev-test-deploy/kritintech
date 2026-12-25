import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function CTABand({
  eyebrow = 'Start a Conversation',
  title = 'Ready to ship AI and software you can prove works?',
  description = 'Schedule a 30-minute architecture review covering AI Assurance, Harness & Context Engineering, Ontology Creation, and Quality Engineering tailored to your stack.',
  primaryLabel = 'Book a Consultation',
  primaryTo = '/contact#book',
  secondaryLabel = 'Send a Project Brief',
  secondaryTo = '/contact',
  className = 'py-16 md:py-24 bg-white dark:bg-[#090E1A]',
}) {
  return (
    <section className={className}>
      <div className="container mx-auto px-6">
        <div className="rounded-[2rem] bg-[#090E1A] text-white px-7 py-14 md:px-16 md:py-20 text-center relative overflow-hidden border border-white/10">
          <div
            className="absolute -top-24 left-1/2 -translate-x-1/2 w-[36rem] h-[18rem] rounded-full bg-blue-600/15 blur-[120px] pointer-events-none"
            aria-hidden="true"
          />
          <div className="relative z-10 max-w-2xl mx-auto">
            {eyebrow && (
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-300 mb-4">
                {eyebrow}
              </p>
            )}
            <h2 className="section-heading font-display font-bold text-white mb-5">
              {title}
            </h2>
            {description && (
              <p className="text-base sm:text-lg text-slate-400 leading-relaxed mb-9">
                {description}
              </p>
            )}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto bg-white text-slate-950 hover:bg-slate-100 border-0"
              >
                <Link to={primaryTo}>
                  {primaryLabel}
                  <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                </Link>
              </Button>
              {secondaryLabel && secondaryTo && (
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto bg-transparent text-white border-white/20 hover:bg-white/10 hover:text-white hover:border-white/30 dark:bg-transparent dark:text-white dark:border-white/20"
                >
                  <Link to={secondaryTo}>{secondaryLabel}</Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
