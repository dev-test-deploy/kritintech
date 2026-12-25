import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Briefcase, ShieldCheck, Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO } from '@/components/SEO';

const MODELS = [
  {
    icon: Briefcase,
    title: '1. Project-Based & Milestone Delivery',
    idealFor: 'Defined automation build-outs, security penetration audits, WCAG 2.2 certification, or peak-event load testing.',
    highlights: [
      'Fixed price and guaranteed milestone delivery dates',
      'Turnkey framework or audit report handoff to your internal team',
      'Zero long-term commitment required',
    ],
  },
  {
    icon: Users,
    title: '2. Dedicated Agile QE Squad (Staff Augmentation+)',
    idealFor: 'Growing SaaS and product engineering teams needing embedded SDETs who attend daily standups and own CI/CD quality gates.',
    highlights: [
      'Dedicated Senior SDETs + fractional Principal Architect oversight',
      'Includes AutoMagiQ™ self-healing locator technology',
      'Seamless Slack, Jira, GitHub/GitLab, and timezone alignment',
    ],
  },
  {
    icon: ShieldCheck,
    title: '3. Managed Testing Center of Excellence (CoE)',
    idealFor: 'Mid-to-large enterprises seeking end-to-end SLA ownership across functional, mobile, OTT, performance, and security QA.',
    highlights: [
      'Full governance, test strategy, and release-readiness sign-off',
      '24/7 follow-the-sun regression execution & real-device lab access',
      'Executive KPI scorecards in QACentral™',
    ],
  },
  {
    icon: Sparkles,
    title: '4. AI Outcome-Based Transformation',
    idealFor: 'Organizations deploying autonomous Agentic AI workflows or modernizing legacy Selenium suites with measurable cost-reduction targets.',
    highlights: [
      'Shared-success milestones tied to cycle-time reduction and coverage KPIs',
      'Full AgentGuard™ safety & RAG groundedness benchmarking',
      'Executive quarterly business reviews (QBRs)',
    ],
  },
];

export function HowWeEngage() {
  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <SEO
        title="How We Engage | Flexible QA & Agentic AI Delivery Models | Kritin Tech"
        description="Explore Kritin Tech’s four enterprise engagement models: Project-Based QA, Dedicated SDET Squads, Managed QA CoE, and AI Outcome-Based partnerships."
        path="/how-we-engage"
      />

      <section className="bg-brand-wash text-white py-24 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <span className="eyebrow mb-4 justify-center text-blue-300">Partnership Models</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6">
            How We Engage With Your Engineering Team
          </h1>
          <p className="text-xl text-slate-300 mb-8 leading-relaxed">
            Flexible delivery models engineered to match your release cadence, governance requirements, and internal team structure.
          </p>
          <Button
            asChild
            variant="outline"
            className="bg-white/10 text-white border-white/20 hover:bg-white/20 font-bold rounded-xl px-6 py-5 h-auto"
          >
            <Link to="/engagement-model-comparison">
              Compare All 4 Models Side-by-Side <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      <div className="container mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {MODELS.map((model) => {
            const IconComp = model.icon;
            return (
              <div
                key={model.title}
                className="bg-white rounded-3xl p-8 md:p-10 border border-slate-200 shadow-premium flex flex-col"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                  <IconComp className="w-7 h-7" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-3">{model.title}</h2>
                <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                  <strong className="text-slate-900">Best For:</strong> {model.idealFor}
                </p>
                <ul className="space-y-3 mt-auto pt-4 border-t border-slate-100">
                  {model.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm font-medium text-slate-700">
                      <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-3xl p-10 border border-slate-200 text-center max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Not Sure Which Model Fits Your Roadmap?
          </h2>
          <p className="text-slate-600 mb-8 max-w-2xl mx-auto">
            Answer 4 quick questions in our Project Analysis Wizard and receive a tailored staffing and platform recommendation.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="bg-primary text-white hover:bg-primary/90 font-bold rounded-xl px-8 py-6 h-auto">
              <Link to="/project-analysis">
                Start Free QE Assessment <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-xl px-8 py-6 h-auto font-bold">
              <Link to="/engagement-model-comparison">View Detailed Comparison Matrix</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HowWeEngage;
