import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Calculator } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO } from '@/components/SEO';
import { PageHero } from '@/components/site/PageHero';
import { CTABand } from '@/components/site/CTABand';

const ENGAGEMENT_TIERS = [
  {
    name: 'Project-Based Audit or Sprint',
    price: '$3,500',
    unit: 'starting / project',
    description:
      'Fixed-scope automation sprints, AI assurance & red-team audits, WCAG compliance, or pre-launch load tests.',
    features: [
      'Fixed deliverables and milestone schedule',
      'Architecture, risk & coverage scorecard',
      'Automated Playwright / API or eval harness baseline',
      'OWASP Security or WCAG 2.2 AA report',
      '2 weeks of post-delivery handover support',
    ],
    cta: 'Request Project Scope',
    link: '/contact#book',
  },
  {
    name: 'Dedicated Engineering Pod',
    price: '$8,500',
    unit: '/ month',
    recommended: true,
    description:
      'Embedded senior AI & QE architects integrated inside your repositories, sprints, and CI/CD pipelines.',
    features: [
      'Senior SDETs / AI engineers + principal architect',
      'Bundled AutoMagiQ™ self-healing automation',
      'Continuous CI/CD PR gating & eval regression',
      'Real-device mobile, OTT, or load lab access',
      'Weekly executive velocity & quality reporting',
    ],
    cta: 'Book a Consultation',
    link: '/contact#book',
  },
  {
    name: 'Enterprise Managed CoE',
    price: 'Custom',
    unit: 'tailored SLA',
    description:
      'End-to-end Quality Engineering Center of Excellence and AI Assurance governance across multiple squads.',
    features: [
      'Multi-squad QE, AppSec, Perf & AI engineers',
      'Enterprise suite access across all 5 accelerators',
      '24/7 follow-the-sun release validation',
      'VPC / air-gapped deployment & SOC 2 / HIPAA SLAs',
      'Outcome-based cycle-time KPI targets',
    ],
    cta: 'Talk to Principals',
    link: '/contact#book',
  },
];

const PRICING_FAQS = [
  {
    q: 'How quickly can a pod ramp up on our codebase?',
    a: 'Senior architects typically complete onboarding and ship an initial automated smoke suite, eval baseline, or audit report within 5 to 10 business days.',
  },
  {
    q: 'Are your proprietary accelerators included?',
    a: 'Yes. Dedicated Pod and Managed CoE engagements include bundled accelerator access tailored to your stack, or you can license any platform standalone.',
  },
  {
    q: 'Can we start with a short pilot first?',
    a: 'Yes. Most teams begin with a 2-week proof-of-value automating one high-priority user journey or evaluating one production AI workflow.',
  },
  {
    q: 'Who owns the IP and code?',
    a: 'You retain 100% ownership of all test suites, eval harnesses, ontologies, and pipelines authored during our engagement under mutual NDA.',
  },
];

export function PricingPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: PRICING_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#090E1A]">
      <SEO
        title="Transparent QA Services & AI Engineering Pricing | Kritin Tech"
        description="Flexible Quality Engineering engagement models and AI assurance pricing. Compare Project-Based Audits, Dedicated Pods, and Enterprise Managed CoE."
        path="/pricing"
        schema={faqSchema}
      />

      <PageHero
        eyebrow="Transparent Engagement Investment"
        title="Flexible pricing aligned to measurable outcomes"
        description="Start with a fixed-scope audit, embed a dedicated engineering pod, or build a managed Center of Excellence."
        actions={
          <>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
              <Link to="/services-and-engagement-pricing">Service-by-Service Rate Card</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
              <Link to="/engagement-model-comparison">Compare Engagement Models</Link>
            </Button>
          </>
        }
      />

      <section className="py-16 md:py-24 bg-alabaster border-b border-slate-200/70 dark:border-white/10">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto items-stretch">
            {ENGAGEMENT_TIERS.map((tier) => (
              <div
                key={tier.name}
                className={`rounded-3xl p-8 md:p-9 border flex flex-col ${
                  tier.recommended
                    ? 'bg-[#090E1A] text-white border-white/15 shadow-elevated'
                    : 'bg-white dark:bg-[#0D1322] border-slate-200/80 dark:border-white/10'
                }`}
              >
                <div className="mb-6">
                  {tier.recommended && (
                    <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-sky-300 mb-2">
                      Most Common Model
                    </span>
                  )}
                  <h2 className={`text-2xl font-display font-bold mb-2 ${tier.recommended ? 'text-white' : 'text-slate-950 dark:text-white'}`}>
                    {tier.name}
                  </h2>
                  <p className={`text-sm leading-relaxed ${tier.recommended ? 'text-slate-400' : 'text-slate-600 dark:text-slate-400'}`}>
                    {tier.description}
                  </p>
                </div>

                <div className={`mb-7 pb-6 border-b ${tier.recommended ? 'border-white/10' : 'border-slate-100 dark:border-white/10'}`}>
                  <span className={`text-4xl font-display font-extrabold ${tier.recommended ? 'text-white' : 'text-slate-950 dark:text-white'}`}>
                    {tier.price}
                  </span>
                  <span className={`text-sm ml-2 ${tier.recommended ? 'text-slate-400' : 'text-slate-500'}`}>
                    {tier.unit}
                  </span>
                </div>

                <ul className="space-y-3.5 mb-8 flex-grow">
                  {tier.features.map((feat) => (
                    <li
                      key={feat}
                      className={`flex items-start gap-2.5 text-sm ${
                        tier.recommended ? 'text-slate-200' : 'text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  asChild
                  size="lg"
                  className={tier.recommended ? 'w-full bg-white text-slate-950 hover:bg-slate-100 border-0' : 'w-full'}
                >
                  <Link to={tier.link}>
                    {tier.cta} <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            ))}
          </div>

          <div className="max-w-6xl mx-auto mt-10 bg-white dark:bg-[#0D1322] border border-slate-200/80 dark:border-white/10 rounded-3xl p-7 md:p-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-2xl bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white flex items-center justify-center shrink-0">
                <Calculator className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg font-display font-bold text-slate-950 dark:text-white mb-1">
                  Estimate annual automation savings before committing
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Compare current manual regression spend against accelerated delivery.
                </p>
              </div>
            </div>
            <Button asChild variant="outline" className="shrink-0">
              <Link to="/roi-calculator">Open ROI Calculator</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white dark:bg-[#090E1A]">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-slate-950 dark:text-white mb-8 text-center">
            Pricing &amp; engagement FAQs
          </h2>
          <div className="divide-y divide-slate-200 dark:divide-white/10 border-y border-slate-200 dark:border-white/10">
            {PRICING_FAQS.map((faq) => (
              <details key={faq.q} className="group py-4">
                <summary className="flex items-center justify-between cursor-pointer list-none font-semibold text-slate-900 dark:text-white min-h-[44px]">
                  <span>{faq.q}</span>
                  <span className="ml-4 text-slate-400 group-open:rotate-45 transition-transform text-xl leading-none">+</span>
                </summary>
                <p className="mt-2 pb-2 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </div>
  );
}

export default PricingPage;
