import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Tv, Landmark, HeartPulse, Cpu, ShoppingBag, Cloud, Smartphone } from 'lucide-react';
import { SEO, getSEOConfig } from '@/components/SEO';
import { PageHero } from '@/components/site/PageHero';
import { CTABand } from '@/components/site/CTABand';
import { industriesList } from '@/data/industriesData';

const ICON_MAP = {
  'ott-media': Tv,
  fintech: Landmark,
  healthcare: HeartPulse,
  'iot-devices': Cpu,
  ecommerce: ShoppingBag,
  saas: Cloud,
  mobile: Smartphone,
};

export function IndustriesHubPage() {
  const seo = getSEOConfig('industries');

  return (
    <div className="min-h-screen bg-white dark:bg-[#0A0C10]">
      <SEO {...seo} />

      <PageHero
        eyebrow="Domain Expertise"
        title="Industry-specific AI assurance and quality engineering"
        description="Domain-calibrated test matrices, regulatory controls, and hardware labs tailored to the standards your industry operates under."
      />

      <section className="py-16 md:py-24 bg-alabaster border-b border-slate-200/70 dark:border-white/10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industriesList.map((ind) => {
              const IconComp = ICON_MAP[ind.slug] || Cloud;
              return (
                <Link
                  key={ind.slug}
                  to={`/industries/${ind.slug}`}
                  className="group bg-white dark:bg-[#11141B] rounded-[4px] border border-slate-200/80 dark:border-white/10 p-8 hover:border-slate-300 dark:hover:border-white/25 hover:border-slate-400 dark:hover:border-white/25 transition-all duration-300 flex flex-col"
                >
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <div className="w-11 h-11 rounded-[4px] bg-slate-50 dark:bg-white/10 border border-slate-200/80 dark:border-white/10 text-slate-900 dark:text-white flex items-center justify-center group-hover:bg-slate-950 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-slate-950 transition-colors">
                      <IconComp className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-white/10 px-2.5 py-1 rounded-full">
                      {ind.shortName}
                    </span>
                  </div>

                  <h2 className="text-xl font-display font-bold text-slate-950 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors">
                    {ind.name}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6 flex-grow">
                    {ind.description}
                  </p>
                  <span className="inline-flex items-center text-sm font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-sky-400 mt-auto pt-4 border-t border-slate-100 dark:border-white/10">
                    Explore {ind.shortName}
                    <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CTABand />
    </div>
  );
}

export default IndustriesHubPage;
