import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Shield, Tv, Cpu, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO } from '@/components/SEO';
import { caseStudiesData } from '@/data/caseStudiesData';

export function TestingCaseStudiesPage() {
  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <SEO
        title="Software Testing & QA Case Studies | IoT, OTT, FinTech & AI | Kritin Tech"
        description="Explore deep technical QA case studies across IoT device labs, 20M+ viewer OTT streaming, FinTech PCI-DSS security, and autonomous AI agent validation."
        path="/testing-case-studies"
      />

      <section className="relative bg-brand-wash text-white py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.5] pointer-events-none" aria-hidden="true" />
        <div className="container relative z-10 mx-auto max-w-4xl text-center">
          <span className="eyebrow mb-4 justify-center text-blue-300">Engineering Benchmarks</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6">
            Testing &amp; QA Case Studies
          </h1>
          <p className="text-xl text-slate-300 leading-relaxed">
            How Kritin Tech solves complex hardware fragmentation, live-stream concurrency, financial security compliance, and non-deterministic AI agent validation.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-6 py-16 space-y-12">
        {/* Highlight Domain Pillars */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Cpu,
              title: 'IoT & Device Lab QA',
              stat: '2,000+ Devices',
              desc: 'Hardware-in-the-loop firmware, OTA rollback, and BLE/MQTT companion app validation.',
            },
            {
              icon: Tv,
              title: 'OTT & Live Broadcast',
              stat: '20M+ Viewers',
              desc: 'StreamAssure™ perceptual VMAF video scoring, ABR switching, and Smart TV certification.',
            },
            {
              icon: Shield,
              title: 'FinTech & AppSec',
              stat: '100% Compliance',
              desc: 'Continuous PCI-DSS 4.0, SOC 2, API fuzzing, and ledger idempotency verification.',
            },
            {
              icon: Bot,
              title: 'Agentic AI Safety',
              stat: '99.2% Accuracy',
              desc: 'AgentGuard™ hallucination detection, RAG groundedness, and adversarial red-teaming.',
            },
          ].map((pillar) => {
            const IconComp = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <IconComp className="w-6 h-6" />
                </div>
                <div className="text-2xl font-extrabold text-slate-900 mb-1">{pillar.stat}</div>
                <h2 className="text-lg font-bold text-slate-800 mb-2">{pillar.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{pillar.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Detailed Case Study Breakdowns */}
        <div className="space-y-8">
          {caseStudiesData.map((cs) => (
            <div
              key={cs.slug}
              className="bg-white rounded-3xl p-8 md:p-10 border border-slate-200 shadow-premium grid lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="bg-blue-50 text-blue-700 font-bold text-xs px-3 py-1 rounded-full">
                    {cs.industry}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">{cs.client}</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                  <Link to={`/case-studies/${cs.slug}`} className="hover:text-primary transition-colors">
                    {cs.title}
                  </Link>
                </h3>
                <p className="text-slate-600 mb-4 leading-relaxed">
                  <strong className="text-slate-900">Challenge:</strong> {cs.challenge}
                </p>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  <strong className="text-slate-900">Solution &amp; Impact:</strong> {cs.solution}{' '}
                  {cs.results}
                </p>
                <Link
                  to={`/case-studies/${cs.slug}`}
                  className="inline-flex items-center font-bold text-primary hover:underline"
                >
                  View Full Technical Case Study
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>

              <div className="lg:col-span-4 bg-slate-50 rounded-2xl p-6 border border-slate-100 space-y-4">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Verified Outcomes
                </div>
                {cs.metrics.map((m) => (
                  <div key={m.label} className="flex items-center justify-between border-b border-slate-200/70 pb-3 last:border-0 last:pb-0">
                    <span className="text-sm font-medium text-slate-700 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                      {m.label}
                    </span>
                    <span className="text-xl font-black text-primary">{m.value}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-brand-wash text-white rounded-3xl p-10 md:p-14 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Benchmark Your Quality Engineering Pipeline?
          </h2>
          <p className="text-slate-300 max-w-2xl mx-auto mb-8">
            Request a free technical assessment or calculate your potential automation savings in under 2 minutes.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="bg-white text-slate-900 hover:bg-slate-100 font-bold rounded-xl px-8 py-6 h-auto">
              <Link to="/project-analysis">Start Free QE Assessment</Link>
            </Button>
            <Button asChild size="lg" className="bg-primary text-white hover:bg-primary/90 font-bold rounded-xl px-8 py-6 h-auto border-0">
              <Link to="/roi-calculator">Launch ROI Calculator</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TestingCaseStudiesPage;
