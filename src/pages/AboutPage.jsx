import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Layers, Globe, Award, ArrowRight, Lock, FileCheck2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO, getSEOConfig } from '@/components/SEO';
import { PageHero } from '@/components/site/PageHero';
import { SectionHeader } from '@/components/site/SectionHeader';
import { CTABand } from '@/components/site/CTABand';
import { EvalHarnessDiagram } from '@/components/site/ArchitectureDiagrams';

const PRINCIPLES = [
  {
    icon: Layers,
    title: 'Accelerator-Backed Delivery',
    desc: 'Every engagement builds on five reusable platforms instead of starting from a blank repository.',
  },
  {
    icon: ShieldCheck,
    title: 'Deterministic AI Safety',
    desc: 'Repeatable eval harnesses, RAG groundedness checks, and adversarial red-teaming wired into CI/CD.',
  },
  {
    icon: Globe,
    title: 'Real-Hardware Precision',
    desc: 'Validation on 2,000+ physical Smart TVs, consoles, IoT devices, and phones—not emulators alone.',
  },
  {
    icon: Award,
    title: 'Outcome-Driven SLAs',
    desc: 'Success measured by defect escape rate, CI feedback speed, and verifiable engineering savings.',
  },
];

const PRACTICE_LEADS = [
  {
    monogram: 'AI',
    title: 'AI Assurance & Harness Practice',
    location: 'Silicon Valley, CA',
    focus: 'Eval harnesses, OWASP LLM red-teaming, ISO/IEC 42001 & EU AI Act control mapping.',
  },
  {
    monogram: 'KG',
    title: 'Context & Ontology Practice',
    location: 'Silicon Valley, CA • Hybrid',
    focus: 'Hybrid RAG retrieval, MCP tool contracts, RDF/OWL ontologies, and Neo4j GraphRAG.',
  },
  {
    monogram: 'QE',
    title: 'Quality Engineering & OTT Labs',
    location: 'Global Delivery Centers',
    focus: 'Self-healing automation, real-device Smart TV labs, distributed load & WCAG 2.2 AA.',
  },
];

export function AboutPage() {
  const seo = getSEOConfig('about');

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <SEO {...seo} />

      <PageHero
        eyebrow="AI Transformation Partner"
        title="Your engineering partner for enterprise AI transformation"
        description="Headquartered in Silicon Valley, Kritin Tech unites principal AI architects, Quality Engineering leads, and reusable testing platforms to help enterprises ship secure, reliable AI systems."
        metrics={[
          { value: '150+', label: 'Enterprise QA & AI engagements delivered' },
          { value: '2,000+', label: 'Physical mobile, OTT & IoT lab devices' },
          { value: '5', label: 'Proprietary engineering accelerators' },
          { value: 'NDA-First', label: 'Strict confidentiality & IP ownership' },
        ]}
      />

      {/* Mission & Architecture */}
      <section className="py-16 md:py-24 bg-[#F5F5F7] dark:bg-[#0D0D10] border-b border-black/[0.06] dark:border-white/[0.08]">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0066CC] dark:text-[#2997FF] mb-3">
                Our Mission
              </p>
              <h2 className="section-heading font-display font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] mb-5">
                From reactive testing bottleneck to verifiable engineering
              </h2>
              <p className="text-[#6E6E73] dark:text-[#A1A1A6] text-base sm:text-lg leading-relaxed mb-5">
                Traditional QA was built for slow, monolithic release cycles. As teams ship microservices, multi-device streaming apps, and non-deterministic AI agents, manual regression and brittle scripts cannot keep up.
              </p>
              <p className="text-[#6E6E73] dark:text-[#A1A1A6] text-base sm:text-lg leading-relaxed mb-8">
                We combine <strong className="text-[#1D1D1F] dark:text-[#F5F5F7]">AI Engineering &amp; Assurance</strong> (Harness Engineering, Context Engineering, Ontology Creation) with <strong className="text-[#1D1D1F] dark:text-[#F5F5F7]">Enterprise Quality Engineering</strong>—so every release is backed by evidence, not hope.
              </p>
              <Button asChild size="lg">
                <Link to="/how-we-engage">
                  How We Engage
                  <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                </Link>
              </Button>
            </div>

            <div className="lg:col-span-6">
              <EvalHarnessDiagram />
            </div>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="py-16 md:py-24 bg-white dark:bg-black">
        <div className="container mx-auto px-6">
          <SectionHeader
            eyebrow="Principles"
            title="What sets our engineering teams apart"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PRINCIPLES.map((val) => {
              const IconComp = val.icon;
              return (
                <div
                  key={val.title}
                  className="apple-card apple-card-hover p-7"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#0071E3]/[0.08] dark:bg-[#2997FF]/[0.14] text-[#0066CC] dark:text-[#2997FF] flex items-center justify-center mb-5">
                    <IconComp className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-display font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] mb-2">
                    {val.title}
                  </h3>
                  <p className="text-sm text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed mb-0">
                    {val.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Practice Leadership & Governance */}
      <section className="py-16 md:py-24 bg-[#F5F5F7] dark:bg-[#0D0D10] border-t border-black/[0.06] dark:border-white/[0.08]">
        <div className="container mx-auto px-6">
          <SectionHeader
            eyebrow="Practices & Governance"
            title="Specialized practices, direct principal access"
            description="No layers of account managers. You work directly with the practice architects responsible for your delivery."
          />

          <div className="grid md:grid-cols-3 gap-5 mb-8">
            {PRACTICE_LEADS.map((lead) => (
              <div
                key={lead.title}
                className="apple-card p-8"
              >
                <div className="w-11 h-11 rounded-xl bg-[#1D1D1F] dark:bg-[#F5F5F7] text-white dark:text-[#1D1D1F] font-mono text-xs font-bold flex items-center justify-center mb-5">
                  {lead.monogram}
                </div>
                <h3 className="text-xl font-display font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] mb-1">
                  {lead.title}
                </h3>
                <p className="text-xs font-medium text-[#0066CC] dark:text-[#2997FF] mb-3">
                  {lead.location}
                </p>
                <p className="text-sm text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed mb-0">
                  {lead.focus}
                </p>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div className="apple-card flex items-start gap-4 p-6">
              <Lock className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="text-base font-display font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] mb-1">
                  Full IP &amp; NDA Protection
                </h3>
                <p className="text-sm text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed mb-0">
                  Every harness, test suite, ontology schema, and integration we author for you is 100% client-owned under mutual NDA.
                </p>
              </div>
            </div>
            <div className="apple-card flex items-start gap-4 p-6">
              <FileCheck2 className="w-5 h-5 text-[#0066CC] dark:text-[#2997FF] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="text-base font-display font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] mb-1">
                  Transparent Governance Alignment
                </h3>
                <p className="text-sm text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed mb-0">
                  We design controls aligned with ISO/IEC 42001, NIST AI RMF, OWASP LLM Top 10, PCI-DSS 4.0, and WCAG 2.2 AA requirements.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABand />
    </div>
  );
}

export default AboutPage;
