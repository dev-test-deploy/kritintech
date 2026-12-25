import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO, buildCanonicalUrl } from '@/components/SEO';
import { PageHero } from '@/components/site/PageHero';
import { CTABand } from '@/components/site/CTABand';
import { ServiceDiagram } from '@/components/site/ArchitectureDiagrams';
import { findServiceBySlug, servicesData } from '@/data/servicesData';
import { caseStudiesData } from '@/data/caseStudiesData';

const ENGAGEMENT_TIMELINE = [
  {
    phase: 'Weeks 1–2',
    title: 'Architecture & Risk Baseline',
    desc: 'Audit existing pipelines, agents, data boundaries, and failure modes. Deliver a prioritized blueprint and target metrics.',
  },
  {
    phase: 'Weeks 3–6',
    title: 'Implementation & CI/CD Gates',
    desc: 'Principal architects embed inside your repos to build eval harnesses, automation suites, ontologies, or security controls.',
  },
  {
    phase: 'Week 7+',
    title: 'Continuous Verification & Handover',
    desc: 'Run with SLA-backed release telemetry or transfer full ownership with playbooks and team enablement sessions.',
  },
];

function matchCaseStudy(slug = '') {
  const s = slug.toLowerCase();
  if (s.includes('ott') || s.includes('stream')) return caseStudiesData.find((c) => c.slug === 'ott-platform-optimization');
  if (s.includes('security') || s.includes('assurance')) return caseStudiesData.find((c) => c.slug === 'fintech-security-testing');
  if (s.includes('access') || s.includes('performance') || s.includes('cloud')) return caseStudiesData.find((c) => c.slug === 'healthcare-system-reliability');
  if (s.includes('device') || s.includes('mobile') || s.includes('iot')) return caseStudiesData.find((c) => c.slug === 'iot-device-ecosystem-testing');
  if (s.includes('harness') || s.includes('context') || s.includes('ontology') || s.includes('agent')) {
    return caseStudiesData.find((c) => c.slug === 'agentic-ai-customer-operations') || caseStudiesData[0];
  }
  return caseStudiesData.find((c) => c.slug === 'enterprise-automation-transformation') || caseStudiesData[0];
}

export function ServicePage() {
  const { slug } = useParams();
  const service = findServiceBySlug(slug);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const canonicalPath = `/services/${service.slug}`;
  const proofCase = matchCaseStudy(service.slug);
  const relatedServices = servicesData.filter((s) => s.slug !== service.slug).slice(0, 3);

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${service.title} Services`,
    serviceType: service.title,
    provider: {
      '@type': 'Organization',
      name: 'Kritin Tech',
      url: 'https://kritintech.com',
    },
    description: service.description,
    url: buildCanonicalUrl(canonicalPath),
    areaServed: 'Global',
  };

  const faqSchema =
    Array.isArray(service.faqs) && service.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: service.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.a,
            },
          })),
        }
      : null;

  return (
    <div className="min-h-screen bg-white dark:bg-[#090E1A] pb-20 lg:pb-0">
      <SEO
        title={`${service.title} Services | Kritin Tech`}
        description={`${service.description} Discover how Kritin Tech’s ${service.title} and ${service.inHouseProduct.name} accelerate enterprise delivery.`}
        path={canonicalPath}
        schema={faqSchema ? [serviceSchema, faqSchema] : serviceSchema}
      />

      {/* 1. Luminous Hero */}
      <PageHero
        eyebrow="Kritin Tech Service Practice"
        title={service.title}
        description={service.description}
        actions={
          <>
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link to="/contact#book">
                Book a Consultation
                <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
              <Link to="/services-and-engagement-pricing">View Pricing Guidance</Link>
            </Button>
          </>
        }
      />

      {/* Main 6-Part Buyer Body */}
      <div className="bg-alabaster border-b border-slate-200/70 dark:border-white/10 py-16 md:py-24">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-10">
              {/* 2. The Problem & Reference Architecture */}
              <section className="bg-white dark:bg-[#0D1322] p-7 sm:p-10 rounded-3xl border border-slate-200/80 dark:border-white/10">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600 dark:text-sky-400 mb-2">
                  The Challenge &amp; Architecture
                </p>
                <h2 className="text-2xl md:text-3xl font-display font-bold mb-5 text-slate-950 dark:text-white">
                  Built for production reliability, not demos
                </h2>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base sm:text-lg mb-8">
                  {service.details}
                </p>
                <ServiceDiagram slug={service.slug} />
              </section>

              {/* 3. What You Deliver */}
              <section className="bg-white dark:bg-[#0D1322] p-7 sm:p-10 rounded-3xl border border-slate-200/80 dark:border-white/10">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600 dark:text-sky-400 mb-2">
                  Deliverables
                </p>
                <h2 className="text-2xl md:text-3xl font-display font-bold mb-6 text-slate-950 dark:text-white">
                  What our engineering pod ships
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {service.features.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-start gap-3 p-4 rounded-2xl bg-[#FAFAF9] dark:bg-white/[0.03] border border-slate-200/70 dark:border-white/10"
                    >
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="font-medium text-sm sm:text-base text-slate-900 dark:text-slate-100">
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* 4. Engagement Timeline */}
              <section className="bg-white dark:bg-[#0D1322] p-7 sm:p-10 rounded-3xl border border-slate-200/80 dark:border-white/10">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600 dark:text-sky-400 mb-2">
                  How We Deliver
                </p>
                <h2 className="text-2xl md:text-3xl font-display font-bold mb-8 text-slate-950 dark:text-white">
                  Typical engagement timeline
                </h2>
                <div className="grid sm:grid-cols-3 gap-6">
                  {ENGAGEMENT_TIMELINE.map((step, i) => (
                    <div
                      key={step.phase}
                      className={`pt-5 border-t-2 ${
                        i === 0 ? 'border-slate-950 dark:border-white' : 'border-slate-200 dark:border-white/15'
                      }`}
                    >
                      <p className="font-mono text-xs text-slate-500 dark:text-slate-400 mb-2">
                        {step.phase}
                      </p>
                      <h3 className="text-base font-display font-bold text-slate-950 dark:text-white mb-2">
                        {step.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 5. Proof: Matched Case Study */}
              {proofCase && (
                <section className="bg-white dark:bg-[#0D1322] p-7 sm:p-10 rounded-3xl border border-slate-200/80 dark:border-white/10">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600 dark:text-sky-400 mb-2">
                    Representative Proof
                  </p>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                    <h2 className="text-2xl font-display font-bold text-slate-950 dark:text-white mb-0">
                      {proofCase.title}
                    </h2>
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400 shrink-0">
                      {proofCase.duration} • {proofCase.industry}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                    {proofCase.results}
                  </p>
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    {proofCase.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-2xl bg-[#FAFAF9] dark:bg-white/[0.03] border border-slate-200/70 dark:border-white/10 p-4"
                      >
                        <div className="font-display text-xl sm:text-2xl font-bold text-slate-950 dark:text-white tabular-nums">
                          {m.value}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                  <Link
                    to={`/case-studies/${proofCase.slug}`}
                    className="inline-flex items-center text-sm font-semibold text-blue-600 dark:text-sky-400 hover:underline"
                  >
                    Read full case study
                    <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
                  </Link>
                </section>
              )}

              {/* 6. FAQs */}
              {Array.isArray(service.faqs) && service.faqs.length > 0 && (
                <section className="bg-white dark:bg-[#0D1322] p-7 sm:p-10 rounded-3xl border border-slate-200/80 dark:border-white/10">
                  <h2 className="text-2xl md:text-3xl font-display font-bold mb-6 text-slate-950 dark:text-white">
                    Frequently Asked Questions
                  </h2>
                  <div className="divide-y divide-slate-200 dark:divide-white/10 border-y border-slate-200 dark:border-white/10">
                    {service.faqs.map((faq) => (
                      <details key={faq.q} className="group py-4">
                        <summary className="flex items-center justify-between cursor-pointer list-none font-semibold text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-sky-400 transition-colors min-h-[44px]">
                          <span>{faq.q}</span>
                          <span
                            className="ml-4 text-slate-400 group-open:rotate-45 transition-transform text-xl leading-none"
                            aria-hidden="true"
                          >
                            +
                          </span>
                        </summary>
                        <p className="mt-2 pb-2 text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
                          {faq.a}
                        </p>
                      </details>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Sticky Sidebar: Proprietary Accelerator */}
            <aside className="lg:col-span-4">
              <div className="bg-[#090E1A] text-white p-8 rounded-3xl border border-white/10 sticky top-28">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 text-sky-300 border border-white/15 rounded-full text-xs font-semibold tracking-wider uppercase mb-6">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  Included Accelerator
                </div>
                <h3 className="text-2xl font-display font-bold mb-3 text-white">
                  {service.inHouseProduct.name}
                </h3>
                <p className="text-slate-400 mb-6 text-sm leading-relaxed">
                  {service.inHouseProduct.description}
                </p>
                <ul className="space-y-3 mb-8">
                  {service.inHouseProduct.features.map((feat) => (
                    <li key={feat} className="flex items-start text-sm text-slate-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 mr-2.5 shrink-0" />
                      {feat}
                    </li>
                  ))}
                </ul>

                <div className="space-y-3">
                  <Button asChild size="lg" className="w-full bg-white text-slate-950 hover:bg-slate-100 border-0">
                    <Link to="/contact#book">
                      Book a Consultation
                      <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                    </Link>
                  </Button>
                  {service.inHouseProduct.slug && (
                    <Button
                      asChild
                      variant="outline"
                      size="lg"
                      className="w-full bg-transparent text-white border-white/20 hover:bg-white/10 hover:text-white dark:bg-transparent dark:text-white dark:border-white/20"
                    >
                      <Link to={`/products/${service.inHouseProduct.slug}`}>
                        Explore {service.inHouseProduct.name}
                      </Link>
                    </Button>
                  )}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>

      {/* Related Services */}
      <section className="py-16 md:py-20 bg-white dark:bg-[#090E1A]">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-display font-bold mb-8 text-slate-950 dark:text-white">
            Related services
          </h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                to={`/services/${rel.slug}`}
                className="group p-6 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-[#FAFAF9] dark:bg-[#0D1322] hover:bg-white dark:hover:bg-white/5 hover:border-slate-300 transition-all"
              >
                <h3 className="font-display font-bold text-slate-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-sky-400 text-lg mb-2">
                  {rel.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-2">
                  {rel.shortDesc || rel.description}
                </p>
                <span className="text-xs font-semibold text-slate-900 dark:text-white inline-flex items-center">
                  Explore <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABand />

      {/* Sticky Mobile Consultation Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 dark:bg-[#090E1A]/95 backdrop-blur-md border-t border-slate-200 dark:border-white/10 px-4 py-3">
        <Button asChild className="w-full min-h-[44px]">
          <Link to="/contact#book">
            Book a Consultation
            <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </div>
  );
}

export default ServicePage;
