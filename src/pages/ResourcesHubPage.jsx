import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calculator, ClipboardCheck, FileCheck2, BookOpen, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO } from '@/components/SEO';
import { PageHero } from '@/components/site/PageHero';
import { CTABand } from '@/components/site/CTABand';
import { resourcesData } from '@/data/contentData';

export function ResourcesHubPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#0A0C10]">
      <SEO
        title="Quality Engineering Resources, ROI Calculator & Checklists | Kritin Tech"
        description="Interactive QA Automation ROI Calculator, 5-Level QE Maturity Assessment, OTT Streaming QA Checklist, and technical engineering guides."
        path="/resources"
      />

      <PageHero
        eyebrow="Engineering Toolkit"
        title="Resources, assessments & tools"
        description="Interactive calculators, maturity diagnostics, and production checklists built for engineering leaders."
      />

      <section className="py-16 md:py-24 bg-alabaster border-b border-slate-200/70 dark:border-white/10">
        <div className="container mx-auto px-6 space-y-14">
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-[#0A0C10] text-[#111317] dark:text-white rounded-[4px] p-8 border-2 border-[#111317] dark:border-white flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-[4px] bg-[#F6F6F4] dark:bg-white/10 text-[#111317] dark:text-white flex items-center justify-center mb-6">
                  <Calculator className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-blue-700 dark:text-sky-400 block mb-2">
                  / Interactive Tool
                </span>
                <h2 className="text-2xl font-display font-semibold text-[#111317] dark:text-white mb-3">
                  QA Automation ROI Calculator
                </h2>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-8">
                  Model annual cost savings, hours reclaimed, and payback timeline when adopting self-healing automation.
                </p>
              </div>
              <Button asChild size="lg" className="w-full">
                <Link to="/roi-calculator">
                  Launch Calculator <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                </Link>
              </Button>
            </div>

            {resourcesData.map((res) => (
              <div
                key={res.slug}
                className="bg-white dark:bg-[#11141B] rounded-[4px] border border-slate-200/80 dark:border-white/10 p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-[4px] bg-slate-50 dark:bg-white/10 border border-slate-200/80 dark:border-white/10 text-slate-900 dark:text-white flex items-center justify-center mb-6">
                    <ClipboardCheck className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-600 dark:text-sky-400 block mb-2">
                    {res.badge || res.type}
                  </span>
                  <h2 className="text-2xl font-display font-bold text-slate-950 dark:text-white mb-3">
                    {res.title}
                  </h2>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-8">
                    {res.description}
                  </p>
                </div>
                <Button asChild size="lg" variant="outline" className="w-full">
                  <Link to={`/resources/${res.slug}`}>
                    Open {res.type} <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { to: '/blog', icon: BookOpen, title: 'Engineering Blog & Guides', desc: 'Deep architecture blueprints on Harness, Context, Ontology & QA.' },
              { to: '/case-studies', icon: FileCheck2, title: 'Client Case Studies', desc: 'Challenge, approach, and measured outcomes across 5 industries.' },
              { to: '/testimonials', icon: Award, title: 'Client Feedback (NDA)', desc: 'Anonymized summaries from enterprise engineering leaders.' },
            ].map((item) => {
              const IconComp = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className="group bg-white dark:bg-[#11141B] p-7 rounded-[4px] border border-slate-200/80 dark:border-white/10 hover:border-slate-300 transition-all"
                >
                  <IconComp className="w-6 h-6 text-blue-600 dark:text-sky-400 mb-4" aria-hidden="true" />
                  <h3 className="text-lg font-display font-bold text-slate-950 dark:text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">{item.desc}</p>
                  <span className="text-sm font-semibold text-slate-900 dark:text-white inline-flex items-center">
                    Explore <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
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

export default ResourcesHubPage;
