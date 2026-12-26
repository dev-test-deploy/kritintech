import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SEO } from '@/components/SEO';
import { PageHero } from '@/components/site/PageHero';
import { CTABand } from '@/components/site/CTABand';

const CLIENT_FEEDBACK = [
  {
    code: 'OTT',
    role: 'VP of Quality Engineering',
    sector: 'Global Sports Streaming (NDA)',
    metric: '60% Faster Living-Room QA',
    quote:
      'StreamAssure™ reduced our Smart TV and console certification cycle by 60%. We now stream live broadcasts to millions of concurrent viewers with far fewer playback incidents.',
    caseStudy: '/case-studies/ott-platform-optimization',
  },
  {
    code: 'FIN',
    role: 'Chief Technology Officer',
    sector: 'Enterprise FinTech Platform (NDA)',
    metric: '100% PCI-DSS 4.0 Pass',
    quote:
      'Kritin Tech’s AI security and API fuzzing suites uncovered authorization edge cases that manual pen-tests missed. We cleared our PCI-DSS 4.0 and SOC 2 audits without findings.',
    caseStudy: '/case-studies/fintech-security-testing',
  },
  {
    code: 'HLT',
    role: 'VP of Digital Health Product',
    sector: 'Healthcare Provider (NDA)',
    metric: '99.99% Portal Uptime',
    quote:
      'Kritin Tech modernized our telehealth QA pipeline—helping us sustain 99.99% system availability, WCAG 2.1 AA compliance, and a 70% drop in production defects.',
    caseStudy: '/case-studies/healthcare-system-reliability',
  },
  {
    code: 'IOT',
    role: 'VP of Hardware & Firmware',
    sector: 'Connected Hardware Co. (NDA)',
    metric: '2,000+ Devices Verified',
    quote:
      'Testing OTA firmware updates and BLE companion apps across 2,000+ physical device permutations seemed unmanageable until we partnered with Kritin Tech’s lab team.',
    caseStudy: '/case-studies/iot-device-ecosystem-testing',
  },
  {
    code: 'ENT',
    role: 'Director of Enterprise Quality',
    sector: 'Enterprise Technology Leader (NDA)',
    metric: '80% Less Maintenance',
    quote:
      'Migrating brittle Selenium suites to AutoMagiQ™ self-healing automation cut regression execution time by 70% and removed most of our post-release locator maintenance.',
    caseStudy: '/case-studies/enterprise-automation-transformation',
  },
  {
    code: 'AI',
    role: 'Chief AI Officer',
    sector: 'Enterprise AI SaaS (NDA)',
    metric: '99.2% Eval Detection',
    quote:
      'AgentGuard™ gave our engineering and risk teams the repeatable safety benchmarks required to promote autonomous customer-operations agents into production.',
    caseStudy: '/case-studies/agentic-ai-customer-operations',
  },
];

export function TestimonialsPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#0A0C10]">
      <SEO
        title="Client Feedback & NDA-Protected Outcomes | Kritin Tech"
        description="Outcomes and feedback from CTOs, VPs of Engineering, and QA Directors who partner with Kritin Tech under NDA for AI assurance and quality engineering."
        path="/testimonials"
      />

      <PageHero
        eyebrow="NDA-Protected Client Feedback"
        title="Outcomes reported by engineering leaders"
        description="Most of our enterprise engagements operate under strict confidentiality agreements. Named executive references are shared privately during technical discovery."
      />

      <section className="py-16 md:py-24 bg-alabaster border-b border-slate-200/70 dark:border-white/10">
        <div className="container mx-auto px-6">
          <div className="mb-10 flex items-start gap-3 rounded-[4px] border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#11141B] p-5 max-w-3xl">
            <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              We do not publish unverified stock portraits or fabricated client names. Below are anonymized summaries from enterprise engagements; direct reference calls are arranged under NDA.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CLIENT_FEEDBACK.map((item) => (
              <article
                key={item.code}
                className="bg-white dark:bg-[#11141B] rounded-[4px] border border-slate-200/80 dark:border-white/10 p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-[4px] bg-slate-950 dark:bg-white text-white dark:text-slate-950 font-mono text-xs font-bold">
                      {item.code}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-400/20 px-2.5 py-1 rounded-full">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      {item.metric}
                    </span>
                  </div>

                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-8">
                    “{item.quote}”
                  </p>
                </div>

                <div className="pt-5 border-t border-slate-100 dark:border-white/10 flex items-center justify-between gap-3">
                  <div>
                    <h2 className="text-sm font-display font-bold text-slate-950 dark:text-white mb-0.5">
                      {item.role}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{item.sector}</p>
                  </div>
                  <Link
                    to={item.caseStudy}
                    className="inline-flex items-center text-xs font-semibold text-blue-600 dark:text-sky-400 hover:underline shrink-0"
                  >
                    Case study
                    <ArrowRight className="w-3.5 h-3.5 ml-1" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title="Need a direct reference in your industry?"
        description="Book a 30-minute call and we can arrange a confidential conversation with an existing engineering leader under NDA."
        primaryLabel="Request Reference Call"
        primaryTo="/contact#book"
        secondaryLabel="View Case Studies"
        secondaryTo="/case-studies"
      />
    </div>
  );
}

export default TestimonialsPage;
