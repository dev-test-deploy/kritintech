import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO } from '@/components/SEO';
import { PageHero } from '@/components/site/PageHero';
import { CTABand } from '@/components/site/CTABand';

const COMPARISON_ROWS = [
  { dimension: 'Billing Structure', project: 'Fixed-Scope Milestone', dedicated: 'Monthly Retainer / Pod', managed: 'SLA-Based Monthly Retainer', outcome: 'Base + KPI Milestone' },
  { dimension: 'Minimum Commitment', project: '2 – 6 Weeks', dedicated: '3 Months (Monthly After)', managed: '6 – 12 Months', outcome: '6 Months' },
  { dimension: 'Onboarding Speed', project: '3 – 5 Business Days', dedicated: '5 – 7 Business Days', managed: '10 Business Days', outcome: '7 – 10 Business Days' },
  { dimension: 'Accelerators Included', project: 'Optional Add-On', dedicated: 'AutoMagiQ™ + QACentral™', managed: 'All 5 Platforms Included', outcome: 'All 5 Platforms Included' },
  { dimension: 'Real-Device Lab Access', project: 'Scoped Matrix', dedicated: 'Priority Shared Lab', managed: '24/7 Dedicated Rack', outcome: '24/7 Dedicated Rack' },
  { dimension: 'Delivery Leadership', project: 'Project Lead', dedicated: 'Co-Managed w/ Your Lead', managed: 'Kritin QA Director', outcome: 'Principal AI & QE Architect' },
];

export function EngagementModelComparisonPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#0A0C10]">
      <SEO
        title="Engagement Model Comparison Matrix | Kritin Tech"
        description="Compare Kritin Tech’s Project-Based, Dedicated Pod, Managed CoE, and AI Outcome-Based engagement models side-by-side."
        path="/engagement-model-comparison"
      />

      <PageHero
        eyebrow="Side-by-Side Comparison"
        title="Engagement model comparison matrix"
        description="Choose the operational structure that fits your team, release speed, and governance needs."
      />

      <section className="py-16 md:py-24 bg-alabaster border-b border-slate-200/70 dark:border-white/10">
        <div className="container mx-auto px-6">
          <div className="bg-white dark:bg-[#11141B] rounded-[4px] border border-slate-200/80 dark:border-white/10 overflow-hidden mb-10">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[780px]">
                <thead>
                  <tr className="bg-[#F6F6F4] dark:bg-[#11141B] text-[#111317] dark:text-white text-xs font-mono uppercase tracking-wider border-b border-slate-200 dark:border-white/10">
                    <th className="p-5 font-semibold">Dimension</th>
                    <th className="p-5 font-semibold">Project-Based</th>
                    <th className="p-5 font-semibold text-blue-700 dark:text-sky-300">Dedicated Pod</th>
                    <th className="p-5 font-semibold">Managed CoE</th>
                    <th className="p-5 font-semibold">AI Outcome-Based</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-white/10 text-sm">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.dimension} className="hover:bg-slate-50 dark:hover:bg-white/[0.03]">
                      <td className="p-5 font-semibold text-slate-950 dark:text-white">{row.dimension}</td>
                      <td className="p-5 text-slate-600 dark:text-slate-400">{row.project}</td>
                      <td className="p-5 font-semibold text-slate-950 dark:text-white bg-blue-50/40 dark:bg-blue-950/20">{row.dedicated}</td>
                      <td className="p-5 text-slate-600 dark:text-slate-400">{row.managed}</td>
                      <td className="p-5 text-slate-700 dark:text-slate-300 font-medium">{row.outcome}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="text-center">
            <Button asChild size="lg">
              <Link to="/contact#book">
                Get a Custom Recommendation
                <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <CTABand />
    </div>
  );
}

export default EngagementModelComparisonPage;
