import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO, getSEOConfig } from '@/components/SEO';
import { PageHero } from '@/components/site/PageHero';
import { CTABand } from '@/components/site/CTABand';
import { servicesData } from '@/data/servicesData';

const DEV_AGENT_SLUGS = [
  'durable-ai-agents',
  'software-development',
  'ai-agentic-workflows',
];

const AI_PRACTICE_SLUGS = [
  'ai-assurance',
  'harness-engineering',
  'context-engineering',
  'ontology-engineering',
  'agentic-ai-testing',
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
  { id: 'dev', label: 'Development & Durable Agents' },
  { id: 'ai', label: 'AI Assurance & Context' },
  { id: 'qe', label: 'Quality & Security' },
];

export function ServicesHubPage() {
  const seo = getSEOConfig('services');
  const [activeTab, setActiveTab] = useState('all');

  const { devServices, aiServices, qeServices } = useMemo(() => {
    const bySlug = new Map(servicesData.map((s) => [s.slug, s]));
    const dev = DEV_AGENT_SLUGS.map((slug) => bySlug.get(slug)).filter(Boolean);
    const ai = AI_PRACTICE_SLUGS.map((slug) => bySlug.get(slug)).filter(Boolean);
    const qe = QE_PRACTICE_SLUGS.map((slug) => bySlug.get(slug)).filter(Boolean);

    const assigned = new Set([...DEV_AGENT_SLUGS, ...AI_PRACTICE_SLUGS, ...QE_PRACTICE_SLUGS]);
    for (const svc of servicesData) {
      if (!assigned.has(svc.slug)) {
        qe.push(svc);
      }
    }
    return { devServices: dev, aiServices: ai, qeServices: qe };
  }, []);

  const renderCardGrid = (items, sectionLabel, sectionTitle, sectionDesc) => (
    <div className="mb-20 last:mb-0">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10 pb-6 border-b border-black/[0.06] dark:border-white/[0.08]">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0066CC] dark:text-[#2997FF] mb-2">
            {sectionLabel}
          </p>
          <h2 className="text-2xl md:text-3xl font-display font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] mb-0">
            {sectionTitle}
          </h2>
        </div>
        <p className="text-sm md:text-base text-[#6E6E73] dark:text-[#A1A1A6] max-w-md lg:text-right leading-relaxed mb-0">
          {sectionDesc}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((service) => {
          const IconComponent = service.Icon;
          return (
            <Link
              key={service.slug}
              to={`/services/${service.slug}`}
              className="group apple-card apple-card-hover p-8 flex flex-col h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
            >
              <div
                className="w-10 h-10 rounded-xl bg-[#0071E3]/[0.08] dark:bg-[#2997FF]/[0.14] text-[#0066CC] dark:text-[#2997FF] flex items-center justify-center mb-5"
                aria-hidden="true"
              >
                <IconComponent className="w-5 h-5" />
              </div>

              <h3 className="text-xl font-display font-semibold mb-2.5 text-[#1D1D1F] dark:text-[#F5F5F7] group-hover:text-[#0066CC] dark:group-hover:text-[#2997FF] transition-colors">
                {service.title}
              </h3>
              <p className="text-sm md:text-[0.95rem] text-[#6E6E73] dark:text-[#A1A1A6] mb-6 flex-grow leading-relaxed">
                {service.shortDesc || service.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-6">
                {service.features.slice(0, 3).map((feat) => (
                  <span
                    key={feat}
                    className="text-xs font-medium bg-[#F5F5F7] dark:bg-white/[0.06] text-[#6E6E73] dark:text-[#A1A1A6] border border-black/[0.05] dark:border-white/[0.08] px-2.5 py-1 rounded-full"
                  >
                    {feat}
                  </span>
                ))}
              </div>

              <span className="inline-flex items-center text-sm font-medium text-[#0066CC] dark:text-[#2997FF] mt-auto pt-4 border-t border-black/[0.06] dark:border-white/[0.08]">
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
    <div className="min-h-screen bg-white dark:bg-black">
      <SEO {...seo} />

      <PageHero
        eyebrow="SERVICE PRACTICES"
        title="Software development, durable AI agents, and enterprise assurance"
        description="From full-stack software development and crash-safe, scalable AI agents for complex business processes to AI assurance, security red-teaming, and real-device quality labs."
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
      <section className="py-16 md:py-24 bg-[#F5F5F7] dark:bg-[#0D0D10] border-b border-black/[0.06] dark:border-white/[0.08]">
        <div className="container mx-auto px-6">
          {/* Apple Pill Category Tabs */}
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
                  className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all border min-h-[40px] ${
                    isSelected
                      ? 'bg-[#1D1D1F] text-white border-[#1D1D1F] dark:bg-[#F5F5F7] dark:text-[#1D1D1F] dark:border-[#F5F5F7]'
                      : 'bg-white dark:bg-[#161617] text-[#6E6E73] dark:text-[#A1A1A6] border-black/[0.08] dark:border-white/[0.12] hover:text-[#1D1D1F] dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {(activeTab === 'all' || activeTab === 'dev') &&
            renderCardGrid(
              devServices,
              'Practice 01',
              'Development & Scalable Durable AI Agents',
              'Custom full-stack software, cloud microservices, and secure, crash-safe AI agents engineered for complex enterprise business processes.'
            )}

          {(activeTab === 'all' || activeTab === 'ai') &&
            renderCardGrid(
              aiServices,
              'Practice 02',
              'AI Assurance, Harness, Context & Ontology',
              'Guardrails, deterministic evaluation harnesses, hybrid context pipelines, and semantic ontologies for autonomous AI.'
            )}

          {(activeTab === 'all' || activeTab === 'qe') &&
            renderCardGrid(
              qeServices,
              'Practice 03',
              'Quality Engineering, Security & Device Labs',
              'Self-healing automation, real-device OTT & mobile validation, cloud resilience, performance, OWASP security, and accessibility.'
            )}
        </div>
      </section>

      {/* Related Solutions */}
      <section className="py-20 bg-white dark:bg-black">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0066CC] dark:text-[#2997FF] mb-2">
              Related Solutions
            </p>
            <h2 className="text-2xl md:text-3xl font-display font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] mb-0">
              Explore specialized AI delivery &amp; engagement models
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { to: '/agentic-ai-solutions', title: 'Durable Agentic AI Solutions' },
              { to: '/ai-automation', title: 'AI Process Automation' },
              { to: '/ai-integration-services', title: 'AI Integration Services' },
              { to: '/how-we-engage', title: 'How We Engage & SLAs' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group apple-card apple-card-hover flex items-center justify-between gap-3 p-6 font-display font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]"
              >
                <span>{item.title}</span>
                <ArrowRight
                  className="w-4 h-4 shrink-0 text-[#6E6E73] group-hover:text-[#0066CC] dark:group-hover:text-[#2997FF] group-hover:translate-x-1 transition-all"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title="Need help scoping your software, durable AI agents, or QA roadmap?"
        description="Speak directly with a principal architect to plan architecture, security, and delivery milestones."
        primaryLabel="Speak with an engineer"
        primaryTo="/contact#book"
      />
    </div>
  );
}

export default ServicesHubPage;
