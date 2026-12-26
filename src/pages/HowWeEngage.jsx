import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Briefcase, ShieldCheck, Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO } from '@/components/SEO';
import { PageHero } from '@/components/site/PageHero';
import { CTABand } from '@/components/site/CTABand';

const MODELS = [
  {
    icon: Briefcase,
    title: '01 • Project-Based Delivery',
    idealFor: 'Defined automation build-outs, AI assurance audits, WCAG compliance, or peak-event load testing.',
    highlights: [
      'Fixed price and clear milestone delivery dates',
      'Turnkey framework or audit report handed to your team',
      'No long-term retainer commitment required',
    ],
  },
  {
    icon: Users,
    title: '02 • Dedicated Engineering Pod',
    idealFor: 'Product teams needing embedded senior SDETs and AI architects inside daily standups and CI/CD.',
    highlights: [
      'Dedicated senior engineers + principal architect oversight',
      'Includes AutoMagiQ™ self-healing locator accelerators',
      'Slack, Jira, GitHub/GitLab, and timezone alignment',
    ],
  },
  {
    icon: ShieldCheck,
    title: '03 • Managed Quality CoE',
    idealFor: 'Enterprises seeking SLA-backed ownership across functional, mobile, OTT, performance, and security QA.',
    highlights: [
      'Full governance, strategy, and release-readiness sign-off',
      'Follow-the-sun regression & real-device lab access',
      'Executive quality telemetry inside QACentral™',
    ],
  },
  {
    icon: Sparkles,
    title: '04 • AI Outcome-Based Partnership',
    idealFor: 'Teams shipping autonomous AI agents or modernizing legacy suites around clear cycle-time KPIs.',
    highlights: [
      'Shared-success milestones tied to measurable metrics',
      'Full AgentGuard™ eval harness & RAG benchmarking',
      'Quarterly architecture & risk reviews',
    ],
  },
];

export function HowWeEngage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#0A0C10]">
      <SEO
        title="How We Engage | Flexible QA & AI Delivery Models | Kritin Tech"
        description="Explore Kritin Tech’s four enterprise engagement models: Project-Based, Dedicated Pods, Managed CoE, and AI Outcome-Based partnerships."
        path="/how-we-engage"
      />

      <PageHero
        eyebrow="Partnership Models"
        title="How we engage with your engineering team"
        description="Flexible delivery structures built around your release cadence, governance needs, and internal team maturity."
        actions={
          <Button asChild size="lg" variant="outline">
            <Link to="/engagement-model-comparison">
              Compare All 4 Models Side-by-Side
              <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
            </Link>
          </Button>
        }
      />

      <section className="py-16 md:py-24 bg-alabaster border-b border-slate-200/70 dark:border-white/10">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {MODELS.map((model) => {
              const IconComp = model.icon;
              return (
                <div
                  key={model.title}
                  className="bg-white dark:bg-[#11141B] rounded-[4px] p-8 md:p-10 border border-slate-200/80 dark:border-white/10 flex flex-col"
                >
                  <div className="w-11 h-11 rounded-[4px] bg-slate-50 dark:bg-white/10 border border-slate-200/80 dark:border-white/10 text-slate-900 dark:text-white flex items-center justify-center mb-6">
                    <IconComp className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl font-display font-bold text-slate-950 dark:text-white mb-3">
                    {model.title}
                  </h2>
                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 leading-relaxed">
                    <strong className="text-slate-900 dark:text-white">Best for:</strong> {model.idealFor}
                  </p>
                  <ul className="space-y-3 mt-auto pt-5 border-t border-slate-100 dark:border-white/10">
                    {model.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTABand
        title="Not sure which engagement model fits best?"
        description="Book a 30-minute call and we’ll recommend the lightest team shape for your target timeline."
        primaryLabel="Book a Consultation"
        primaryTo="/contact#book"
        secondaryLabel="View Comparison Matrix"
        secondaryTo="/engagement-model-comparison"
      />
    </div>
  );
}

export default HowWeEngage;
