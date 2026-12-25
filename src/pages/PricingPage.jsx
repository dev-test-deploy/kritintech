import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, HelpCircle, Calculator } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO } from '@/components/SEO';

const ENGAGEMENT_TIERS = [
  {
    name: 'Project-Based QA & AI Audit',
    price: '$3,500',
    unit: 'starting / project',
    description:
      'Ideal for targeted automation sprints, security/WCAG compliance audits, or pre-launch load testing.',
    features: [
      'Fixed-scope deliverables & milestone schedule',
      'Comprehensive Test Strategy & Execution Report',
      'Automated Playwright / Cypress / API smoke suite',
      'OWASP Security or WCAG 2.2 AA audit scorecard',
      '2 weeks of post-delivery support',
    ],
    cta: 'Request Project Quote',
    link: '/project-analysis',
  },
  {
    name: 'Dedicated QE & Automation Squad',
    price: '$8,500',
    unit: '/ month',
    recommended: true,
    description:
      'Embedded senior SDETs and Quality Architects integrated directly into your agile sprints and CI/CD pipeline.',
    features: [
      'Dedicated Senior SDETs + Part-Time Principal Architect',
      'Full access to AutoMagiQ™ self-healing automation',
      'Continuous CI/CD PR gating & flake triage',
      'Real-device mobile, OTT, or cloud load lab access',
      'Weekly executive velocity & defect metrics in QACentral™',
    ],
    cta: 'Start Free QE Assessment',
    link: '/project-analysis',
  },
  {
    name: 'Enterprise Managed CoE & Agentic AI',
    price: 'Custom',
    unit: 'tailored SLA',
    description:
      'End-to-end Quality Engineering Center of Excellence (CoE) and autonomous Agentic AI transformation.',
    features: [
      'Multi-squad SDET, Performance, AppSec & AI Engineers',
      'Full Enterprise license for AutoMagiQ™, StreamAssure™ & AgentGuard™',
      '24/7 global follow-the-sun release validation',
      'Custom VPC / air-gapped deployment & SOC 2 / HIPAA SLAs',
      'Outcome-based KPI & cost-savings guarantees',
    ],
    cta: 'Contact Enterprise Sales',
    link: '/contact',
  },
];

const PRICING_FAQS = [
  {
    q: 'How quickly can a Kritin Tech QE or AI team ramp up on our codebase?',
    a: 'Our senior SDETs and Quality Architects typically complete environment onboarding and deliver an initial automated smoke suite or audit report within 5 to 10 business days.',
  },
  {
    q: 'Are your proprietary platforms (AutoMagiQ™, StreamAssure™, AgentGuard™) included in managed engagements?',
    a: 'Yes. Dedicated Squad and Managed CoE clients receive bundled platform access tailored to their tech stack, or you can license any of our 5 platforms standalone.',
  },
  {
    q: 'Can we start with a short pilot before committing to a monthly engagement?',
    a: 'Absolutely. We offer a 2-week Proof-of-Value (PoV) pilot where we automate a high-priority user journey or validate an AI agent workflow in your actual CI environment.',
  },
  {
    q: 'How do you handle security, IP ownership, and compliance?',
    a: 'You retain 100% ownership of all test scripts, frameworks, and custom AI workflows we author. We operate under strict NDAs and comply with SOC 2, HIPAA, GDPR, and PCI-DSS standards.',
  },
];

export function PricingPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: PRICING_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <SEO
        title="Transparent QA Services & AI Platform Pricing | Kritin Tech"
        description="Flexible Quality Engineering engagement models and AI testing platform pricing. Compare Project-Based QA, Dedicated SDET Squads, and Enterprise Managed CoE."
        path="/pricing"
        schema={faqSchema}
      />

      <section className="relative bg-brand-wash text-white py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.5] pointer-events-none" aria-hidden="true" />
        <div className="container relative z-10 mx-auto max-w-4xl text-center">
          <span className="eyebrow mb-4 justify-center text-blue-300">Transparent Investment</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6">
            Flexible Pricing Built for Measurable ROI
          </h1>
          <p className="text-xl text-slate-300 mb-8 leading-relaxed">
            Whether you need a targeted pre-launch audit, an embedded SDET automation squad, or a full Agentic AI transformation, our pricing scales with your engineering goals.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20 rounded-xl">
              <Link to="/services-and-engagement-pricing">View Service-by-Service Rate Card</Link>
            </Button>
            <Button asChild variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20 rounded-xl">
              <Link to="/engagement-model-comparison">Compare Engagement Models</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Tiers */}
      <section className="container mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
          {ENGAGEMENT_TIERS.map((tier) => (
            <div
              key={tier.name}
              className={`bg-white rounded-3xl p-8 md:p-10 shadow-premium border relative flex flex-col ${
                tier.recommended
                  ? 'border-primary ring-2 ring-primary/20 lg:scale-105 z-10'
                  : 'border-slate-200'
              }`}
            >
              {tier.recommended && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow">
                  Most Popular Enterprise Choice
                </div>
              )}
              <div className="mb-6 pt-2">
                <h2 className="text-2xl font-bold text-slate-900 mb-2">{tier.name}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{tier.description}</p>
              </div>

              <div className="mb-8 pb-6 border-b border-slate-100">
                <span className="text-4xl font-black text-slate-900">{tier.price}</span>
                <span className="text-sm text-slate-500 ml-2 font-medium">{tier.unit}</span>
              </div>

              <ul className="space-y-4 mb-8 flex-grow">
                {tier.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-3 text-sm text-slate-700 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <Button
                asChild
                size="lg"
                className={`w-full py-6 h-auto rounded-xl font-bold ${
                  tier.recommended
                    ? 'bg-primary text-white hover:bg-primary/90'
                    : 'bg-slate-900 text-white hover:bg-slate-800'
                }`}
              >
                <Link to={tier.link}>
                  {tier.cta} <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          ))}
        </div>

        {/* ROI Banner */}
        <div className="max-w-5xl mx-auto mt-16 bg-blue-50 border border-blue-200 rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-primary text-white flex items-center justify-center shrink-0">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-1">
                Estimate Your Annual QA Savings Before You Commit
              </h3>
              <p className="text-slate-600 text-sm">
                Use our interactive ROI Calculator to compare your current manual QA spend against AI-accelerated automation.
              </p>
            </div>
          </div>
          <Button asChild className="bg-primary text-white hover:bg-primary/90 font-bold rounded-xl px-6 py-5 h-auto shrink-0">
            <Link to="/roi-calculator">Open ROI Calculator</Link>
          </Button>
        </div>
      </section>

      {/* FAQs */}
      <section className="container mx-auto px-6 py-12 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-3">
            Frequently Asked Pricing &amp; Engagement Questions
          </h2>
          <p className="text-slate-600">
            Clear answers on onboarding speed, platform licensing, and enterprise compliance.
          </p>
        </div>

        <div className="space-y-4">
          {PRICING_FAQS.map((faq) => (
            <div
              key={faq.q}
              className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-sm"
            >
              <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-start gap-2.5">
                <HelpCircle className="w-5 h-5 text-primary shrink-0 mt-1" />
                <span>{faq.q}</span>
              </h3>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed pl-7">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default PricingPage;
