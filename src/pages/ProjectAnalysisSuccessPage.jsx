import React, { useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, ArrowRight, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO } from '@/components/SEO';

export function ProjectAnalysisSuccessPage() {
  const location = useLocation();

  const referenceId = useMemo(() => {
    if (location.state && location.state.referenceId) return location.state.referenceId;
    try {
      const saved = sessionStorage.getItem('kritin_last_ref_id');
      if (saved) return saved;
      const generated = `KT-${new Date().getFullYear()}-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
      sessionStorage.setItem('kritin_last_ref_id', generated);
      return generated;
    } catch {
      return `KT-${new Date().getFullYear()}-QE94A`;
    }
  }, [location.state]);

  return (
    <div className="min-h-screen bg-alabaster flex items-center justify-center py-20 px-6">
      <SEO
        title="Assessment Request Received | Kritin Tech"
        description="Thank you for submitting your Quality Engineering and Agentic AI assessment request."
        path="/project-analysis-success"
        noindex={true}
      />

      <div className="bg-white dark:bg-[#11141B] rounded-3xl shadow-elevated p-8 md:p-12 max-w-2xl w-full text-center border border-slate-200/80 dark:border-white/10">
        <div className="w-16 h-16 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
        </div>
        <h1 className="text-3xl font-display font-bold text-slate-950 dark:text-white mb-3">
          Assessment request received
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-400 mb-7">
          Our principal AI and Quality Engineering architects are reviewing your scope.
        </p>

        <div className="bg-[#FAFAF9] dark:bg-white/5 px-6 py-4 rounded-2xl border border-slate-200/80 dark:border-white/10 mb-8 inline-block">
          <span className="text-xs text-slate-500 dark:text-slate-400 block mb-0.5">Reference Number</span>
          <span className="text-xl font-mono font-bold text-slate-950 dark:text-white">{referenceId}</span>
        </div>

        <ol className="text-left bg-[#FAFAF9] dark:bg-white/[0.03] p-6 rounded-2xl border border-slate-200/70 dark:border-white/10 mb-8 space-y-3 text-sm text-slate-700 dark:text-slate-300">
          <li><strong>1. Within 1 business day:</strong> A principal architect reviews your stack and targets.</li>
          <li><strong>2. Tailored plan:</strong> We outline a practical roadmap, team shape, and estimate.</li>
          <li><strong>3. 30-minute walkthrough:</strong> We share a calendar link to review it together.</li>
        </ol>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild size="lg">
            <Link to="/case-studies">
              <FileText className="w-4 h-4 mr-2" /> Explore Case Studies
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to="/services">
              Browse Services <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

export default ProjectAnalysisSuccessPage;
