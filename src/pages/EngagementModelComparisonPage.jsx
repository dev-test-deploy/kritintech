import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO } from '@/components/SEO';

const COMPARISON_ROWS = [
  {
    dimension: 'Billing Structure',
    project: 'Fixed-Scope Milestone',
    dedicated: 'Monthly Retainer per Squad/FTE',
    managed: 'SLA-Based Monthly Retainer',
    outcome: 'Base + KPI Performance Milestone',
  },
  {
    dimension: 'Minimum Commitment',
    project: '2 – 6 Weeks',
    dedicated: '3 Months (Monthly Thereafter)',
    managed: '6 – 12 Months',
    outcome: '6 Months',
  },
  {
    dimension: 'Onboarding Speed',
    project: '3 – 5 Business Days',
    dedicated: '5 – 7 Business Days',
    managed: '10 Business Days',
    outcome: '7 – 10 Business Days',
  },
  {
    dimension: 'Proprietary AI Platforms Included',
    project: 'Optional Add-On',
    dedicated: 'AutoMagiQ™ + QACentral™ Included',
    managed: 'Full 5-Platform Enterprise Suite',
    outcome: 'Full 5-Platform Enterprise Suite',
  },
  {
    dimension: 'Real-Device Lab Access (OTT / Mobile / IoT)',
    project: 'Scoped Device Matrix',
    dedicated: 'Priority Shared Lab Access',
    managed: '24/7 Dedicated Hardware Rack',
    outcome: '24/7 Dedicated Hardware Rack',
  },
  {
    dimension: 'Management & Governance',
    project: 'Kritin Project Lead',
    dedicated: 'Co-Managed with Your Engineering Lead',
    managed: 'Fully Managed by Kritin QA Director',
    outcome: 'Principal AI & QE Architect Led',
  },
];

export function EngagementModelComparisonPage() {
  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <SEO
        title="Engagement Model Comparison Matrix | QA & AI Delivery | Kritin Tech"
        description="Compare Kritin Tech’s Project-Based, Dedicated QE Squad, Managed CoE, and AI Outcome-Based engagement models across billing, SLAs, and platform access."
        path="/engagement-model-comparison"
      />

      <section className="bg-brand-wash text-white py-20 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <span className="eyebrow mb-4 justify-center text-blue-300">Side-by-Side Comparison</span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
            Engagement Model Comparison Matrix
          </h1>
          <p className="text-lg text-slate-300">
            Select the optimal operational structure for your engineering organization.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-6 py-16">
        <div className="bg-white rounded-3xl shadow-premium border border-slate-200 overflow-hidden mb-12">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="bg-slate-900 text-white text-sm">
                  <th className="p-5 font-bold">Evaluation Dimension</th>
                  <th className="p-5 font-bold">Project-Based</th>
                  <th className="p-5 font-bold bg-primary/30">Dedicated QE Squad</th>
                  <th className="p-5 font-bold">Managed QA CoE</th>
                  <th className="p-5 font-bold">AI Outcome-Based</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.dimension} className="hover:bg-slate-50">
                    <td className="p-5 font-bold text-slate-900">{row.dimension}</td>
                    <td className="p-5 text-slate-600">{row.project}</td>
                    <td className="p-5 font-semibold text-slate-900 bg-blue-50/40">
                      {row.dedicated}
                    </td>
                    <td className="p-5 text-slate-600">{row.managed}</td>
                    <td className="p-5 text-slate-700 font-medium">{row.outcome}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="text-center">
          <Button asChild size="lg" className="bg-primary text-white hover:bg-primary/90 font-bold rounded-xl px-8 py-6 h-auto">
            <Link to="/project-analysis">
              Get a Custom Recommendation <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

export default EngagementModelComparisonPage;
