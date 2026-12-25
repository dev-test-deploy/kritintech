import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Workflow, Zap, BarChart3, Shield, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO, buildCanonicalUrl } from '@/components/SEO';

export function AIAutomationPage() {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'AI Business Process Automation Services',
    serviceType: 'Intelligent Process Automation',
    provider: {
      '@type': 'Organization',
      name: 'Kritin Tech',
      url: 'https://kritintech.com',
    },
    description:
      'End-to-end AI business process automation combining intelligent document processing, LLM decision engines, and ERP/CRM orchestration.',
    url: buildCanonicalUrl('/ai-automation'),
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <SEO
        title="AI Business Process Automation Services | Kritin Tech"
        description="Automate complex enterprise operations with AI. Kritin Tech delivers intelligent document processing, autonomous workflows, and measurable operational ROI."
        path="/ai-automation"
        schema={serviceSchema}
      />

      <section className="relative bg-brand-wash text-white py-24 md:py-32 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.5] pointer-events-none" aria-hidden="true" />
        <div className="container relative z-10 mx-auto max-w-4xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="eyebrow mb-5 justify-center text-blue-300"
          >
            Intelligent Operations
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6"
          >
            AI Business Process Automation
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="text-xl text-slate-300 mb-10 leading-relaxed"
          >
            Replace brittle rule-based RPA scripts with cognitive AI workflows that understand unstructured documents, reason across edge cases, and synchronize directly with your enterprise systems.
          </motion.p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="bg-primary text-white hover:bg-primary/90 font-bold rounded-xl px-8 py-6 h-auto"
            >
              <Link to="/project-analysis">
                Request Process Automation Audit <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="bg-white/10 text-white border-white/20 hover:bg-white/20 font-bold rounded-xl px-8 py-6 h-auto"
            >
              <Link to="/roi-calculator">Calculate Automation ROI</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {[
            {
              icon: Zap,
              stat: '80%',
              label: 'Reduction in Manual Processing Time',
              desc: 'Automate high-volume invoice, contract, and support triage workflows end to end.',
            },
            {
              icon: Workflow,
              stat: '99.4%',
              label: 'Data Extraction & Routing Accuracy',
              desc: 'Validated by our dual-model verification and human-in-the-loop confidence gates.',
            },
            {
              icon: BarChart3,
              stat: '3.5x',
              label: 'First-Year Return on Investment',
              desc: 'Rapid deployment cycles that deliver production ROI in under 10 weeks.',
            },
            {
              icon: Shield,
              stat: '100%',
              label: 'Audit Trail & Role Governance',
              desc: 'Complete SOC 2, HIPAA, and GDPR-ready logging for every automated decision.',
            },
          ].map((card) => {
            const IconComp = card.icon;
            return (
              <div
                key={card.label}
                className="bg-white p-7 rounded-2xl border border-slate-200 shadow-sm"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <IconComp className="w-6 h-6" />
                </div>
                <div className="text-3xl font-extrabold text-slate-900 mb-1">{card.stat}</div>
                <h2 className="text-base font-bold text-slate-800 mb-2">{card.label}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{card.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-3xl p-8 md:p-12 border border-slate-200 shadow-premium grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="eyebrow mb-3">Workflow Transformation</span>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">
              High-Impact Processes We Automate
            </h2>
            <ul className="space-y-4">
              {[
                'Intelligent Document Processing (Invoices, Claims, Legal Contracts, Medical Records)',
                'Automated Customer Onboarding, KYC Verification & Risk Scoring',
                'IT Service Desk & DevOps Incident Auto-Remediation Workflows',
                'Omnichannel Order-to-Cash & ERP Exception Resolution',
                'Continuous QA Regression, Test Data Seeding & Release Compliance',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-slate-800 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 space-y-6">
            <h3 className="text-2xl font-bold text-slate-900">
              Our 4-Stage Delivery Blueprint
            </h3>
            <ol className="space-y-4 text-sm text-slate-700">
              <li className="flex gap-3">
                <span className="w-7 h-7 rounded-full bg-primary text-white font-bold flex items-center justify-center shrink-0">
                  1
                </span>
                <div>
                  <strong className="text-slate-900 block">Process Discovery &amp; ROI Modeling</strong>
                  Map bottlenecks, failure rates, and SLA targets in 1–2 weeks.
                </div>
              </li>
              <li className="flex gap-3">
                <span className="w-7 h-7 rounded-full bg-primary text-white font-bold flex items-center justify-center shrink-0">
                  2
                </span>
                <div>
                  <strong className="text-slate-900 block">Agentic Workflow Architecture</strong>
                  Build secure API connectors, LLM pipelines, and confidence thresholds.
                </div>
              </li>
              <li className="flex gap-3">
                <span className="w-7 h-7 rounded-full bg-primary text-white font-bold flex items-center justify-center shrink-0">
                  3
                </span>
                <div>
                  <strong className="text-slate-900 block">AgentGuard™ Safety &amp; Load Validation</strong>
                  Stress-test edge cases, accuracy, and security before production launch.
                </div>
              </li>
              <li className="flex gap-3">
                <span className="w-7 h-7 rounded-full bg-primary text-white font-bold flex items-center justify-center shrink-0">
                  4
                </span>
                <div>
                  <strong className="text-slate-900 block">Continuous Observability &amp; Tuning</strong>
                  Real-time telemetry dashboards tracking throughput and cost per task.
                </div>
              </li>
            </ol>
            <Button asChild className="w-full bg-primary text-white hover:bg-primary/90 font-bold py-6 h-auto rounded-xl">
              <Link to="/contact">Schedule an Automation Discovery Call</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AIAutomationPage;
