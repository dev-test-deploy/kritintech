import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO } from '@/components/SEO';

const SERVICE_PRICING_MATRIX = [
  {
    service: 'Test Automation (Web & API)',
    slug: 'test-automation',
    projectPrice: '$4,500 – $12,000',
    retainerPrice: '$6,500 / mo',
    deliverables: 'Playwright/Cypress framework setup, CI/CD sharding, AutoMagiQ™ self-healing locators',
  },
  {
    service: 'Mobile App Testing (iOS & Android)',
    slug: 'mobile-testing',
    projectPrice: '$4,000 – $10,000',
    retainerPrice: '$6,000 / mo',
    deliverables: 'Real-device cloud execution, Appium 2.0 automation, battery & network profiling',
  },
  {
    service: 'OTT & Smart TV Streaming QA',
    slug: 'ott-testing',
    projectPrice: '$6,000 – $18,000',
    retainerPrice: '$9,500 / mo',
    deliverables: 'StreamAssure™ VMAF scoring, Tizen/webOS/Roku/AppleTV matrix, ABR & DRM validation',
  },
  {
    service: 'Device & Firmware Testing (IoT)',
    slug: 'device-testing',
    projectPrice: '$5,500 – $15,000',
    retainerPrice: '$8,500 / mo',
    deliverables: 'Hardware-in-the-loop (HIL), OTA firmware rollback, BLE/Wi-Fi/MQTT edge sync',
  },
  {
    service: 'AI & Application Security Testing',
    slug: 'ai-security-testing',
    projectPrice: '$5,000 – $14,000',
    retainerPrice: '$7,500 / mo',
    deliverables: 'OWASP Web/API/LLM Top 10 pen-testing, PCI-DSS / SOC 2 / HIPAA audit reports',
  },
  {
    service: 'Agentic AI Safety & RAG Validation',
    slug: 'agentic-ai-testing',
    projectPrice: '$6,500 – $16,000',
    retainerPrice: '$9,000 / mo',
    deliverables: 'AgentGuard™ red-teaming, hallucination & RAG groundedness scoring, tool-call gates',
  },
  {
    service: 'Performance & Cloud Load Testing',
    slug: 'performance-testing',
    projectPrice: '$4,500 – $12,000',
    retainerPrice: '$6,500 / mo',
    deliverables: 'PerfScale™ geo-distributed load generation, chaos fault injection, APM bottleneck profiling',
  },
  {
    service: 'Accessibility Testing (WCAG 2.2 / ADA)',
    slug: 'accessibility-testing',
    projectPrice: '$3,500 – $8,500',
    retainerPrice: '$4,500 / mo',
    deliverables: 'Automated axe-core + manual NVDA/JAWS/VoiceOver audit, remediation PRs & VPAT 2.5',
  },
  {
    service: 'Cloud Migration & Resilience QA',
    slug: 'cloud-testing',
    projectPrice: '$5,000 – $13,000',
    retainerPrice: '$7,000 / mo',
    deliverables: 'AWS/Azure/GCP multi-region failover, Kubernetes auto-scaling & cost optimization audit',
  },
];

export function ServicesAndEngagementPricingPage() {
  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <SEO
        title="Service-by-Service QA & AI Pricing Matrix | Kritin Tech"
        description="Transparent project-based and monthly retainer pricing across Test Automation, OTT Streaming QA, Mobile Device Labs, AI Security, and Accessibility Testing."
        path="/services-and-engagement-pricing"
      />

      <section className="bg-brand-wash text-white py-24 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <span className="eyebrow mb-4 justify-center text-blue-300">Rate Card &amp; Scope</span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Services &amp; Engagement Pricing Guide
          </h1>
          <p className="text-xl text-slate-300 leading-relaxed">
            Compare typical fixed-scope project investments and dedicated monthly retainer rates across all Kritin Tech practices.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-6 py-16">
        <div className="bg-white rounded-3xl shadow-premium border border-slate-200 overflow-hidden mb-12">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-900 text-white text-sm uppercase tracking-wider">
                  <th className="p-5 font-bold">Service Practice</th>
                  <th className="p-5 font-bold">Fixed-Scope Sprint / Audit</th>
                  <th className="p-5 font-bold">Dedicated Monthly Retainer</th>
                  <th className="p-5 font-bold">Key Included Deliverables</th>
                  <th className="p-5 font-bold text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {SERVICE_PRICING_MATRIX.map((row) => (
                  <tr key={row.slug} className="hover:bg-slate-50 transition-colors">
                    <td className="p-5 font-bold text-slate-900">{row.service}</td>
                    <td className="p-5 font-semibold text-slate-700 whitespace-nowrap">
                      {row.projectPrice}
                    </td>
                    <td className="p-5 font-bold text-primary whitespace-nowrap">
                      {row.retainerPrice}
                    </td>
                    <td className="p-5 text-slate-600 max-w-md">{row.deliverables}</td>
                    <td className="p-5 text-right whitespace-nowrap">
                      <Link
                        to={`/services/${row.slug}`}
                        className="text-primary font-bold hover:underline inline-flex items-center"
                      >
                        View Scope <ArrowRight className="w-3.5 h-3.5 ml-1" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {[
            {
              title: 'Zero Hidden Setup Fees',
              desc: 'CI/CD integration, QACentral™ reporting dashboards, and initial test architecture are included in every engagement.',
            },
            {
              title: 'Flexible Scaling Up or Down',
              desc: 'Add real-device OTT/IoT lab capacity or performance engineers prior to major launches with 2 weeks notice.',
            },
            {
              title: '100% IP & Code Ownership',
              desc: 'All Playwright, Cypress, Appium, k6, and AI evaluation repositories reside directly in your Git organization.',
            },
          ].map((item) => (
            <div key={item.title} className="bg-white p-6 rounded-2xl border border-slate-200 flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-green-600 shrink-0 mt-0.5" />
              <div>
                <h2 className="text-base font-bold text-slate-900 mb-1">{item.title}</h2>
                <p className="text-sm text-slate-600">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button asChild size="lg" className="bg-primary text-white hover:bg-primary/90 font-bold rounded-xl px-8 py-6 h-auto">
            <Link to="/project-analysis">
              Build Your Custom Project Estimate <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

export default ServicesAndEngagementPricingPage;
