import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO } from '@/components/SEO';
import { PageHero } from '@/components/site/PageHero';
import { CTABand } from '@/components/site/CTABand';

const SERVICE_PRICING_MATRIX = [
  { service: 'AI Assurance & Governance', slug: 'ai-assurance', projectPrice: '$6,000 – $18,000', retainerPrice: '$9,000 / mo', deliverables: 'ISO 42001 / NIST AI RMF gap audit, OWASP LLM red-teaming, policy controls' },
  { service: 'Harness Engineering', slug: 'harness-engineering', projectPrice: '$6,500 – $16,000', retainerPrice: '$9,000 / mo', deliverables: 'Sandboxed eval harness, golden dataset curation, CI/CD regression gates' },
  { service: 'Context Engineering & RAG', slug: 'context-engineering', projectPrice: '$6,000 – $15,000', retainerPrice: '$8,500 / mo', deliverables: 'Hybrid BM25 + dense RAG, RBAC trimming, MCP tool schema design' },
  { service: 'Ontology Creation & Graphs', slug: 'ontology-engineering', projectPrice: '$7,500 – $20,000', retainerPrice: '$9,500 / mo', deliverables: 'RDF/OWL taxonomy, SHACL rules, Neo4j GraphRAG integration' },
  { service: 'Test Automation (Web & API)', slug: 'test-automation', projectPrice: '$4,500 – $12,000', retainerPrice: '$6,500 / mo', deliverables: 'Playwright/Cypress framework, CI sharding, AutoMagiQ™ self-healing' },
  { service: 'OTT & Smart TV QA', slug: 'ott-testing', projectPrice: '$6,000 – $18,000', retainerPrice: '$9,500 / mo', deliverables: 'StreamAssure™ VMAF, Tizen/webOS/Roku/AppleTV matrix, ABR & DRM' },
  { service: 'Mobile & Device Labs (IoT)', slug: 'device-testing', projectPrice: '$5,500 – $15,000', retainerPrice: '$8,500 / mo', deliverables: 'Real-device cloud & HIL execution, OTA firmware & BLE/Wi-Fi validation' },
  { service: 'Security & Penetration QA', slug: 'ai-security-testing', projectPrice: '$5,000 – $14,000', retainerPrice: '$7,500 / mo', deliverables: 'OWASP Web/API/LLM testing, PCI-DSS / SOC 2 / HIPAA audit reports' },
  { service: 'Performance & Load QA', slug: 'performance-testing', projectPrice: '$4,500 – $12,000', retainerPrice: '$6,500 / mo', deliverables: 'PerfScale™ distributed load, chaos injection, APM profiling' },
  { service: 'Accessibility (WCAG 2.2)', slug: 'accessibility-testing', projectPrice: '$3,500 – $8,500', retainerPrice: '$4,500 / mo', deliverables: 'axe-core + manual screen-reader audit, remediation PRs & VPAT 2.5' },
];

export function ServicesAndEngagementPricingPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#0A0C10]">
      <SEO
        title="Service-by-Service QA & AI Pricing Matrix | Kritin Tech"
        description="Transparent project-based and monthly retainer pricing across AI Assurance, Harness Engineering, Test Automation, OTT Streaming QA, and Security Testing."
        path="/services-and-engagement-pricing"
      />

      <PageHero
        eyebrow="Rate Card & Scope"
        title="Services & engagement pricing guide"
        description="Typical fixed-scope sprint investments and dedicated monthly retainer ranges across every Kritin Tech practice."
      />

      <section className="py-16 md:py-24 bg-alabaster border-b border-slate-200/70 dark:border-white/10">
        <div className="container mx-auto px-6">
          <div className="bg-white dark:bg-[#11141B] rounded-[4px] border border-slate-200/80 dark:border-white/10 overflow-hidden mb-10">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[780px]">
                <thead>
                  <tr className="bg-[#F6F6F4] dark:bg-[#11141B] text-[#111317] dark:text-white text-xs font-mono uppercase tracking-wider border-b border-slate-200 dark:border-white/10">
                    <th className="p-5 font-semibold">Practice</th>
                    <th className="p-5 font-semibold">Fixed-Scope Sprint</th>
                    <th className="p-5 font-semibold">Monthly Retainer</th>
                    <th className="p-5 font-semibold">Included Deliverables</th>
                    <th className="p-5 font-semibold text-right">Scope</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-white/10 text-sm">
                  {SERVICE_PRICING_MATRIX.map((row) => (
                    <tr key={row.slug} className="hover:bg-slate-50 dark:hover:bg-white/[0.03] transition-colors">
                      <td className="p-5 font-semibold text-slate-950 dark:text-white">{row.service}</td>
                      <td className="p-5 font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap">{row.projectPrice}</td>
                      <td className="p-5 font-semibold text-blue-600 dark:text-sky-400 whitespace-nowrap">{row.retainerPrice}</td>
                      <td className="p-5 text-slate-600 dark:text-slate-400 max-w-md">{row.deliverables}</td>
                      <td className="p-5 text-right whitespace-nowrap">
                        <Link
                          to={`/services/${row.slug}`}
                          className="text-slate-900 dark:text-white font-semibold hover:text-blue-600 dark:hover:text-sky-400 inline-flex items-center"
                        >
                          Details <ArrowRight className="w-3.5 h-3.5 ml-1" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: 'Zero hidden setup fees', desc: 'CI/CD integration, reporting dashboards, and initial architecture baselines are included.' },
              { title: 'Flexible scaling', desc: 'Add device lab capacity or performance engineers ahead of major launches with 2 weeks notice.' },
              { title: '100% client IP ownership', desc: 'All test suites, eval harnesses, and ontologies live directly inside your Git organization.' },
            ].map((item) => (
              <div key={item.title} className="bg-white dark:bg-[#11141B] p-6 rounded-[4px] border border-slate-200/80 dark:border-white/10 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="text-base font-display font-bold text-slate-950 dark:text-white mb-1">{item.title}</h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title="Need a tailored estimate for your roadmap?"
        description="Share your scope in 3 fields and receive a realistic estimate from our principal architects."
        primaryLabel="Request Estimate"
        primaryTo="/contact#book"
      />
    </div>
  );
}

export default ServicesAndEngagementPricingPage;
