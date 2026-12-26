import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO, getSEOConfig } from '@/components/SEO';
import { PageHero } from '@/components/site/PageHero';
import { CTABand } from '@/components/site/CTABand';
import { servicesData } from '@/data/servicesData';

const AI_PRACTICE_SLUGS = [
  'ai-assurance',
  'harness-engineering',
  'context-engineering',
  'ontology-engineering',
  'agentic-ai-testing',
  'ai-agentic-workflows',
];

const QE_PRACTICE_SLUGS = [
  'test-automation',
  'ott-testing',
  'mobile-testing',
  'device-testing',
  'ai-security-testing',
  'performance-testing',
  'accessibility-testing',
  'cloud-testing',
  'digital-services-testing',
];

const FILTER_TABS = [
  { id: 'all', label: `All Services (${servicesData.length})` },
  { id: 'ai', label: 'AI Engineering & Assurance' },
  { id: 'qe', label: 'Quality Engineering & Testing' },
];

export function ServicesHubPage() {
  const seo = getSEOConfig('services');
  const [activeTab, setActiveTab] = useState('all');

  const { aiServices, qeServices } = useMemo(() => {
    const bySlug = new Map(servicesData.map((s) => [s.slug, s]));
    const ai = AI_PRACTICE_SLUGS.map((slug) => bySlug.get(slug)).filter(Boolean);
    const qe = QE_PRACTICE_SLUGS.map((slug) => bySlug.get(slug)).filter(Boolean);

    // Ensure any future service added to servicesData still appears cleanly
    const assigned = new Set([...AI_PRACTICE_SLUGS, ...QE_PRACTICE_SLUGS]);
    for (const svc of servicesData) {
      if (!assigned.has(svc.slug)) {
        qe.push(svc);
      }
    }
    return { aiServices: ai, qeServices: qe };
  }, []);

  const renderCardGrid = (items, sectionLabel, sectionTitle, sectionDesc) => (
    <div className="mb-20 last:mb-0">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10 pb-6 border-b border-slate-200/80">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600 mb-2">
            {sectionLabel}
          </p>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-slate-950 dark:text-white mb-0">
            {sectionTitle}
          </h2>
        </div>
        <p className="text-sm md:text-base text-slate-600 max-w-md lg:text-right leading-relaxed">
          {sectionDesc}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((service) => {
          const IconComponent = service.Icon;
          return (
            <Link
              key={service.slug}
              to={`/services/${service.slug}`}
              className="group bg-white dark:bg-[#0A0C10] rounded-[4px] border border-slate-200/80 dark:border-white/10 p-8 hover:border-slate-300 dark:hover:border-white/25 hover:border-slate-400 dark:hover:border-white/25 transition-all duration-300 flex flex-col h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
            >
              <div
                className="w-11 h-11 rounded-[4px] bg-slate-50 border border-slate-200/80 text-[#111317] dark:text-white flex items-center justify-center mb-6 group-hover:bg-slate-950 group-hover:text-white group-hover:border-slate-950 transition-colors duration-300"
                aria-hidden="true"
              >
                <IconComponent className="w-5 h-5" />
              </div>

              <h3 className="text-xl font-display font-bold mb-3 text-slate-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors">
                {service.title}
              </h3>
              <p className="text-sm md:text-[0.95rem] text-slate-600 dark:text-slate-400 mb-6 flex-grow leading-relaxed">
                {service.shortDesc || service.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-6">
                {service.features.slice(0, 3).map((feat) => (
                  <span
                    key={feat}
                    className="text-xs font-medium bg-slate-100/80 text-slate-600 px-2.5 py-1 rounded-full"
                  >
                    {feat}
                  </span>
                ))}
              </div>

              <span className="inline-flex items-center text-sm font-semibold text-[#111317] dark:text-white group-hover:text-blue-600 transition-colors mt-auto pt-4 border-t border-slate-100">
                Explore service
                <ArrowRight
                  className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform"
                  aria-hidden="true"
                />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white dark:bg-[#0A0C10]">
      <SEO {...seo} />

      <PageHero
        eyebrow="SERVICE PRACTICES"
        title="Services built for production AI and zero-defect software"
        description="From AI Assurance, Harness & Context Engineering, and Ontology Creation to full-stack test automation and living-room OTT device labs."
        actions={
          <>
            <Button asChild size="lg">
              <Link to="/contact#book">
                Speak with an engineer
                <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/services-and-engagement-pricing">Inspect rate card</Link>
            </Button>
          </>
        }
      />

      {/* Filter Tabs + Grouped Services Catalog */}
      <section className="py-16 md:py-24 bg-alabaster border-b border-slate-200/70 dark:border-white/10">
        <div className="container mx-auto px-6">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 mb-14" role="tablist" aria-label="Service categories">
            {FILTER_TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-[4px] px-4 py-2.5 text-sm font-medium transition-colors border min-h-[40px] ${
                    isSelected
                      ? 'bg-[#111317] text-white border-[#111317] dark:bg-white dark:text-[#0A0C10] dark:border-white'
                      : 'bg-white dark:bg-white/5 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-white/15 hover:text-[#111317] dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {(activeTab === 'all' || activeTab === 'ai') &&
            renderCardGrid(
              aiServices,
              'Practice 01',
              'AI Engineering & Assurance',
              'Guardrails, deterministic evaluation harnesses, hybrid context pipelines, and semantic ontologies for autonomous AI.'
            )}

          {(activeTab === 'all' || activeTab === 'qe') &&
            renderCardGrid(
              qeServices,
              'Practice 02',
              'Quality Engineering & Enterprise Testing',
              'Self-healing automation, real-device OTT & mobile validation, cloud resilience, performance, security, and accessibility.'
            )}
        </div>
      </section>

      {/* Related Solutions */}
      <section className="py-20 bg-white dark:bg-[#0A0C10]">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600 mb-2">
              Related Solutions
            </p>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-slate-950 dark:text-white mb-0">
              Explore specialized AI delivery &amp; engagement models
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { to: '/agentic-ai-solutions', title: 'Agentic AI Solutions' },
              { to: '/ai-automation', title: 'AI Process Automation' },
              { to: '/ai-integration-services', title: 'AI Integration Services' },
              { to: '/how-we-engage', title: 'How We Engage & SLAs' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group flex items-center justify-between gap-3 bg-[#FAFAF9] hover:bg-white border border-slate-200/80 rounded-[4px] p-6 font-display font-semibold text-slate-950 hover:border-slate-300 hover:border-slate-400 dark:hover:border-white/25 transition-all duration-300"
              >
                <span>{item.title}</span>
                <ArrowRight
                  className="w-4 h-4 shrink-0 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title="Need help scoping your AI & Quality Engineering roadmap?"
        description="Speak directly with a principal architect to benchmark coverage and identify the fastest wins."
        primaryLabel="Speak with an engineer"
        primaryTo="/contact#book"
      />
    </div>
  );
}

export default ServicesHubPage;
