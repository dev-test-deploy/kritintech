import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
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
    <div className="min-h-screen bg-white dark:bg-black pb-20 lg:pb-0">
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
      <div className="bg-[#F5F5F7] dark:bg-[#0D0D10] border-b border-black/[0.06] dark:border-white/[0.08] py-16 md:py-24">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-8 space-y-8">
              {/* 2. The Problem & Reference Architecture */}
              <section className="apple-card p-7 sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0066CC] dark:text-[#2997FF] mb-2.5">
                  The Challenge &amp; Architecture
                </p>
                <h2 className="text-2xl md:text-3xl font-display font-semibold mb-4 text-[#1D1D1F] dark:text-[#F5F5F7]">
                  Built for production reliability, not demos
                </h2>
                <p className="text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed text-base sm:text-lg mb-8">
                  {service.details}
                </p>
                <ServiceDiagram slug={service.slug} />
              </section>

              {/* 3. What You Deliver */}
              <section className="apple-card p-7 sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0066CC] dark:text-[#2997FF] mb-2.5">
                  Deliverables
                </p>
                <h2 className="text-2xl md:text-3xl font-display font-semibold mb-6 text-[#1D1D1F] dark:text-[#F5F5F7]">
                  What our engineering pod ships
                </h2>
                <div className="grid sm:grid-cols-2 gap-3.5">
                  {service.features.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-start gap-3 p-4 rounded-xl bg-[#F5F5F7] dark:bg-white/[0.04] border border-black/[0.05] dark:border-white/[0.08]"
                    >
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="font-medium text-sm sm:text-base text-[#1D1D1F] dark:text-[#F5F5F7]">
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* 4. Engagement Timeline */}
              <section className="apple-card p-7 sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0066CC] dark:text-[#2997FF] mb-2.5">
                  How We Deliver
                </p>
                <h2 className="text-2xl md:text-3xl font-display font-semibold mb-8 text-[#1D1D1F] dark:text-[#F5F5F7]">
                  Typical engagement timeline
                </h2>
                <div className="grid sm:grid-cols-3 gap-6">
                  {ENGAGEMENT_TIMELINE.map((step, i) => (
                    <div
                      key={step.phase}
                      className={`pt-5 border-t-2 ${
                        i === 0 ? 'border-[#0071E3] dark:border-[#2997FF]' : 'border-black/[0.08] dark:border-white/[0.14]'
                      }`}
                    >
                      <p className="font-mono text-xs text-[#6E6E73] dark:text-[#A1A1A6] mb-2">
                        {step.phase}
                      </p>
                      <h3 className="text-base font-display font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] mb-2">
                        {step.title}
                      </h3>
                      <p className="text-sm text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 5. Proof: Matched Case Study */}
              {proofCase && (
                <section className="apple-card p-7 sm:p-10">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0066CC] dark:text-[#2997FF] mb-2.5">
                    Representative Proof
                  </p>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                    <h2 className="text-2xl font-display font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] mb-0">
                      {proofCase.title}
                    </h2>
                    <span className="text-xs font-mono text-[#6E6E73] dark:text-[#A1A1A6] shrink-0">
                      {proofCase.duration} • {proofCase.industry}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed mb-6">
                    {proofCase.results}
                  </p>
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    {proofCase.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl bg-[#F5F5F7] dark:bg-white/[0.04] border border-black/[0.05] dark:border-white/[0.08] p-4"
                      >
                        <div className="font-display text-xl sm:text-2xl font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] tabular-nums">
                          {m.value}
                        </div>
                        <div className="text-xs text-[#6E6E73] dark:text-[#A1A1A6] mt-0.5">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                  <Link
                    to={`/case-studies/${proofCase.slug}`}
                    className="inline-flex items-center text-sm font-medium text-[#0066CC] dark:text-[#2997FF] hover:underline underline-offset-4"
                  >
                    Read full case study
                    <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
                  </Link>
                </section>
              )}

              {/* 6. FAQs */}
              {Array.isArray(service.faqs) && service.faqs.length > 0 && (
                <section className="apple-card p-7 sm:p-10">
                  <h2 className="text-2xl md:text-3xl font-display font-semibold mb-6 text-[#1D1D1F] dark:text-[#F5F5F7]">
                    Frequently Asked Questions
                  </h2>
                  <div className="divide-y divide-black/[0.07] dark:divide-white/[0.09] border-y border-black/[0.07] dark:border-white/[0.09]">
                    {service.faqs.map((faq) => (
                      <details key={faq.q} className="group py-4">
                        <summary className="flex items-center justify-between cursor-pointer list-none font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] hover:text-[#0066CC] dark:hover:text-[#2997FF] transition-colors min-h-[44px]">
                          <span>{faq.q}</span>
                          <span
                            className="ml-4 text-[#6E6E73] group-open:rotate-45 transition-transform text-xl leading-none"
                            aria-hidden="true"
                          >
                            +
                          </span>
                        </summary>
                        <p className="mt-2 pb-2 text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed text-sm sm:text-base">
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
              <div className="apple-card p-8 sticky top-28">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#0066CC] dark:text-[#2997FF] mb-4">
                  <span className="w-2 h-2 rounded-full bg-[#0071E3] dark:bg-[#2997FF]" aria-hidden="true" />
                  Included Accelerator
                </div>
                <h3 className="text-2xl font-display font-semibold mb-3 text-[#1D1D1F] dark:text-[#F5F5F7]">
                  {service.inHouseProduct.name}
                </h3>
                <p className="text-[#6E6E73] dark:text-[#A1A1A6] mb-6 text-sm leading-relaxed">
                  {service.inHouseProduct.description}
                </p>
                <ul className="space-y-3 mb-8 border-t border-black/[0.06] dark:border-white/[0.08] pt-5">
                  {service.inHouseProduct.features.map((feat) => (
                    <li key={feat} className="flex items-start text-sm text-[#1D1D1F] dark:text-[#E5E5EA]">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400 mt-2 mr-2.5 shrink-0" />
                      {feat}
                    </li>
                  ))}
                </ul>

                <div className="space-y-3">
                  <Button asChild size="lg" className="w-full">
                    <Link to="/contact#book">
                      Scope this engagement
                      <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                    </Link>
                  </Button>
                  {service.inHouseProduct.slug && (
                    <Button asChild variant="outline" size="lg" className="w-full">
                      <Link to={`/products/${service.inHouseProduct.slug}`}>
                        Inspect {service.inHouseProduct.name}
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
      <section className="py-16 md:py-20 bg-white dark:bg-black">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-display font-semibold mb-8 text-[#1D1D1F] dark:text-[#F5F5F7]">
            Related services
          </h2>
          <div className="grid sm:grid-cols-3 gap-5">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                to={`/services/${rel.slug}`}
                className="group apple-card apple-card-hover p-6 flex flex-col"
              >
                <h3 className="font-display font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] group-hover:text-[#0066CC] dark:group-hover:text-[#2997FF] text-lg mb-2 transition-colors">
                  {rel.title}
                </h3>
                <p className="text-sm text-[#6E6E73] dark:text-[#A1A1A6] mb-4 line-clamp-2 flex-grow">
                  {rel.shortDesc || rel.description}
                </p>
                <span className="text-xs font-medium text-[#0066CC] dark:text-[#2997FF] inline-flex items-center mt-auto">
                  Explore <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABand />

      {/* Sticky Mobile Consultation Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 apple-glass border-t border-black/[0.06] dark:border-white/[0.08] px-4 py-3">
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
