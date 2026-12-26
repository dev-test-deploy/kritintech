import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ShieldCheck, Tv, Cpu, Bot } from 'lucide-react';
import { SEO } from '@/components/SEO';
import { PageHero } from '@/components/site/PageHero';
import { CTABand } from '@/components/site/CTABand';
import { caseStudiesData } from '@/data/caseStudiesData';

export function TestingCaseStudiesPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#0A0C10]">
      <SEO
        title="Testing & QA Engineering Benchmarks | Kritin Tech"
        description="Technical QA benchmarks across IoT device labs, OTT streaming, FinTech security compliance, and autonomous AI agent validation."
        path="/testing-case-studies"
      />

      <PageHero
        eyebrow="Engineering Benchmarks"
        title="Testing & QA case studies"
        description="How our teams solve device fragmentation, live-stream concurrency, security compliance, and non-deterministic AI validation."
      />

      <section className="py-16 md:py-24 bg-alabaster border-b border-slate-200/70 dark:border-white/10">
        <div className="container mx-auto px-6 space-y-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Cpu, title: 'IoT & Device Lab QA', stat: '2,000+ Devices', desc: 'HIL firmware, OTA rollback, and BLE/MQTT validation.' },
              { icon: Tv, title: 'OTT & Live Broadcast', stat: '20M+ Viewers', desc: 'VMAF video scoring, ABR switching & Smart TV checks.' },
              { icon: ShieldCheck, title: 'FinTech & AppSec', stat: '100% Pass', desc: 'PCI-DSS 4.0, SOC 2, API fuzzing & ledger integrity.' },
              { icon: Bot, title: 'Agentic AI Safety', stat: '99.2% Eval', desc: 'Hallucination detection, RAG checks & red-teaming.' },
            ].map((pillar) => {
              const IconComp = pillar.icon;
              return (
                <div key={pillar.title} className="bg-white dark:bg-[#11141B] rounded-[4px] p-6 border border-slate-200/80 dark:border-white/10">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-white/10 border border-slate-200/80 dark:border-white/10 text-slate-900 dark:text-white flex items-center justify-center mb-4">
                    <IconComp className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="font-display text-2xl font-bold text-slate-950 dark:text-white mb-1">{pillar.stat}</div>
                  <h2 className="text-base font-display font-bold text-slate-900 dark:text-white mb-1.5">{pillar.title}</h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{pillar.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="space-y-6">
            {caseStudiesData.map((cs) => (
              <div
                key={cs.slug}
                className="bg-white dark:bg-[#11141B] rounded-[4px] p-8 md:p-10 border border-slate-200/80 dark:border-white/10 grid lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-8">
                  <div className="flex flex-wrap items-center gap-3 mb-3 text-xs">
                    <span className="font-semibold text-blue-600 dark:text-sky-400">{cs.industry}</span>
                    <span className="text-slate-400">•</span>
                    <span className="text-slate-500 dark:text-slate-400">{cs.client}</span>
                  </div>
                  <h3 className="text-2xl font-display font-bold text-slate-950 dark:text-white mb-3">
                    <Link to={`/case-studies/${cs.slug}`} className="hover:text-blue-600 dark:hover:text-sky-400">
                      {cs.title}
                    </Link>
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mb-3 leading-relaxed">
                    <strong className="text-slate-900 dark:text-white">Challenge:</strong> {cs.challenge}
                  </p>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                    <strong className="text-slate-900 dark:text-white">Result:</strong> {cs.results}
                  </p>
                  <Link
                    to={`/case-studies/${cs.slug}`}
                    className="inline-flex items-center text-sm font-semibold text-blue-600 dark:text-sky-400 hover:underline"
                  >
                    Read full case study
                    <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="lg:col-span-4 bg-[#FAFAF9] dark:bg-white/[0.03] rounded-[4px] p-6 border border-slate-200/70 dark:border-white/10 space-y-3.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                    Measured Outcomes
                  </p>
                  {cs.metrics.map((m) => (
                    <div key={m.label} className="flex items-center justify-between border-b border-slate-200/70 dark:border-white/10 pb-2.5 last:border-0 last:pb-0">
                      <span className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                        {m.label}
                      </span>
                      <span className="font-display text-lg font-bold text-slate-950 dark:text-white">{m.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </div>
  );
}

export default TestingCaseStudiesPage;
