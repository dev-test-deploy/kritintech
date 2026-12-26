import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SEO } from '@/components/SEO';
import { PageHero } from '@/components/site/PageHero';
import { CTABand } from '@/components/site/CTABand';
import { caseStudiesData } from '@/data/caseStudiesData';

export function CaseStudiesHubPage() {
  const [selectedIndustry, setSelectedIndustry] = useState('All');
  const industries = ['All', ...new Set(caseStudiesData.map((cs) => cs.industry))];

  const filteredStudies =
    selectedIndustry === 'All'
      ? caseStudiesData
      : caseStudiesData.filter((cs) => cs.industry === selectedIndustry);

  return (
    <div className="min-h-screen bg-white dark:bg-[#0A0C10]">
      <SEO
        title="Client Case Studies & Verified Outcomes | Kritin Tech"
        description="Explore NDA-protected engineering challenges, architectures, and quantified outcomes across OTT, FinTech, Healthcare, IoT, and Agentic AI."
        path="/case-studies"
      />

      <PageHero
        eyebrow="Proven Enterprise Impact"
        title="Client case studies"
        description="Challenge, engineering approach, and measured outcomes across regulated industries."
      />

      <section className="py-16 md:py-24 bg-alabaster border-b border-slate-200/70 dark:border-white/10">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap gap-2 mb-12">
            {industries.map((ind) => (
              <button
                key={ind}
                type="button"
                onClick={() => setSelectedIndustry(ind)}
                className={`px-4 py-2 min-h-[40px] rounded-full text-sm font-semibold transition-all ${
                  selectedIndustry === ind
                    ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950'
                    : 'bg-white dark:bg-[#11141B] border border-slate-200/80 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-slate-300'
                }`}
              >
                {ind}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStudies.map((study) => (
              <Link
                key={study.slug}
                to={`/case-studies/${study.slug}`}
                className="group bg-white dark:bg-[#11141B] rounded-[4px] border border-slate-200/80 dark:border-white/10 p-8 hover:border-slate-300 dark:hover:border-white/25 hover:border-slate-400 dark:hover:border-white/25 transition-all flex flex-col"
              >
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span className="text-xs font-semibold text-blue-600 dark:text-sky-400">
                    {study.industry}
                  </span>
                  {study.duration && (
                    <span className="text-xs font-mono text-slate-400">{study.duration}</span>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-2 mb-6 pb-5 border-b border-slate-100 dark:border-white/10">
                  {study.metrics.slice(0, 3).map((m) => (
                    <div key={m.label}>
                      <div className="font-display text-lg font-extrabold text-slate-950 dark:text-white tabular-nums">
                        {m.value}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                <h2 className="text-xl font-display font-bold text-slate-950 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors">
                  {study.title}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6 flex-grow">
                  {study.challenge}
                </p>
                <span className="inline-flex items-center text-sm font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-sky-400 mt-auto">
                  Read case study
                  <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </div>
  );
}

export default CaseStudiesHubPage;
