import React from 'react';
import { Link } from 'react-router-dom';
import { Workflow, Zap, BarChart3, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO, buildCanonicalUrl } from '@/components/SEO';
import { PageHero } from '@/components/site/PageHero';
import { CTABand } from '@/components/site/CTABand';

export function AIAutomationPage() {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'AI Business Process Automation Services',
    serviceType: 'Intelligent Process Automation',
    provider: { '@type': 'Organization', name: 'Kritin Tech', url: 'https://kritintech.com' },
    description: 'End-to-end AI business process automation combining intelligent document processing, LLM decision engines, and ERP/CRM orchestration.',
    url: buildCanonicalUrl('/ai-automation'),
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <SEO
        title="AI Business Process Automation Services | Kritin Tech"
        description="Automate complex enterprise operations with AI. Kritin Tech delivers intelligent document processing, autonomous workflows, and measurable operational ROI."
        path="/ai-automation"
        schema={serviceSchema}
      />

      <PageHero
        eyebrow="Intelligent Operations"
        title="AI business process automation"
        description="Replace brittle RPA scripts with verified AI workflows that read unstructured documents, reason through edge cases, and sync safely with your core systems."
        actions={
          <>
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link to="/contact#book">
                Request Automation Audit
                <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
              <Link to="/roi-calculator">Calculate ROI</Link>
            </Button>
          </>
        }
      />

      <section className="py-16 md:py-24 bg-[#F5F5F7] dark:bg-[#0D0D10] border-b border-black/[0.06] dark:border-white/[0.08]">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            {[
              { icon: Zap, stat: '80%', label: 'Less manual processing', desc: 'Automate high-volume invoice, contract, and support triage workflows.' },
              { icon: Workflow, stat: '99.4%', label: 'Extraction accuracy', desc: 'Dual-model verification with human-in-the-loop confidence gates.' },
              { icon: BarChart3, stat: '3.5x', label: 'Year-1 ROI target', desc: 'Focused deployment cycles reaching production in under 10 weeks.' },
              { icon: ShieldCheck, stat: '100%', label: 'Audit trail logging', desc: 'Traceable logs for every automated action and approval gate.' },
            ].map((card) => {
              const IconComp = card.icon;
              return (
                <div key={card.label} className="apple-card apple-card-hover p-7">
                  <div className="w-10 h-10 rounded-xl bg-[#0071E3]/[0.08] dark:bg-[#2997FF]/[0.14] text-[#0066CC] dark:text-[#2997FF] flex items-center justify-center mb-4">
                    <IconComp className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="font-display text-3xl font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] tracking-tight tabular-nums mb-1">{card.stat}</div>
                  <h2 className="text-sm font-display font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] mb-2">{card.label}</h2>
                  <p className="text-sm text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed mb-0">{card.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="apple-card p-8 md:p-10 grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0066CC] dark:text-[#2997FF] mb-2">
                High-Impact Workflows
              </p>
              <h2 className="text-2xl md:text-3xl font-display font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] mb-6">
                Processes we automate end to end
              </h2>
              <ul className="space-y-3.5 text-sm sm:text-base text-[#1D1D1F] dark:text-[#F5F5F7]">
                {[
                  'Intelligent document processing (invoices, claims, contracts, EHR)',
                  'Customer onboarding, KYC verification & risk scoring',
                  'IT service desk & DevOps incident auto-remediation',
                  'Order-to-cash & ERP exception resolution',
                  'Continuous QA regression, test data & release compliance',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#F5F5F7] dark:bg-white/[0.04] p-7 rounded-2xl border border-black/[0.05] dark:border-white/[0.08] space-y-5">
              <h3 className="text-xl font-display font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] mb-0">
                4-stage delivery blueprint
              </h3>
              <ol className="space-y-4 text-sm text-[#6E6E73] dark:text-[#A1A1A6]">
                {[
                  ['01 • Weeks 1–2', 'Discovery & ROI Modeling', 'Map bottlenecks, failure modes, and target SLAs.'],
                  ['02 • Weeks 3–6', 'Workflow Architecture', 'Build connectors, eval pipelines, and approval gates.'],
                  ['03 • Weeks 7–8', 'AgentGuard™ Validation', 'Stress-test edge cases, security, and load before launch.'],
                  ['04 • Ongoing', 'Observability & Tuning', 'Track accuracy, throughput, and cost per resolved task.'],
                ].map(([phase, title, desc]) => (
                  <li key={phase} className="border-t border-black/[0.06] dark:border-white/[0.08] pt-3 first:border-t-0 first:pt-0">
                    <p className="font-mono text-xs text-[#0066CC] dark:text-[#2997FF] mb-0.5">{phase}</p>
                    <p className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">{title}</p>
                    <p className="mb-0">{desc}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <CTABand />
    </div>
  );
}

export default AIAutomationPage;
