import React, { useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO } from '@/components/SEO';

export function ProjectAnalysisSuccessPage() {
  const location = useLocation();

  const referenceId = useMemo(() => {
    if (location.state && location.state.referenceId) {
      return location.state.referenceId;
    }
    try {
      const saved = sessionStorage.getItem('kritin_last_ref_id');
      if (saved) return saved;
      const generated = `KT-${new Date().getFullYear()}-${Math.random()
        .toString(36)
        .substring(2, 7)
        .toUpperCase()}`;
      sessionStorage.setItem('kritin_last_ref_id', generated);
      return generated;
    } catch {
      return `KT-${new Date().getFullYear()}-QE94A`;
    }
  }, [location.state]);

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center py-20 px-6">
      <SEO
        title="Assessment Request Received | Kritin Tech"
        description="Thank you for submitting your Quality Engineering and Agentic AI assessment request."
        path="/project-analysis-success"
        noindex={true}
      />

      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-3xl shadow-xl p-8 md:p-12 max-w-2xl w-full text-center border border-slate-100"
      >
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10" aria-hidden="true" />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
          Thank You! Your Assessment Request Has Been Received.
        </h1>
        <p className="text-lg text-slate-600 mb-8">
          Our Principal Quality &amp; AI Architects are reviewing your project parameters.
        </p>

        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 mb-8 inline-block">
          <span className="text-sm text-slate-500 block mb-1">Reference Number</span>
          <span className="text-2xl font-mono font-bold text-primary">{referenceId}</span>
        </div>

        <div className="text-left bg-blue-50/60 p-6 rounded-2xl border border-blue-100 mb-8 space-y-4">
          <h2 className="font-bold text-slate-900 text-lg">What Happens Next:</h2>
          <div className="flex items-start">
            <div className="w-6 h-6 rounded-full bg-primary text-white text-xs flex items-center justify-center mr-3 mt-0.5 shrink-0 font-bold">
              1
            </div>
            <p className="text-slate-700 text-sm">
              A Senior Solutions Architect will review your stack and scope within 24 business hours.
            </p>
          </div>
          <div className="flex items-start">
            <div className="w-6 h-6 rounded-full bg-primary text-white text-xs flex items-center justify-center mr-3 mt-0.5 shrink-0 font-bold">
              2
            </div>
            <p className="text-slate-700 text-sm">
              We will prepare a tailored automation &amp; AI readiness proposal with clear ROI projections.
            </p>
          </div>
          <div className="flex items-start">
            <div className="w-6 h-6 rounded-full bg-primary text-white text-xs flex items-center justify-center mr-3 mt-0.5 shrink-0 font-bold">
              3
            </div>
            <p className="text-slate-700 text-sm">
              We will reach out to schedule a 30-minute technical walkthrough.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="bg-primary text-primary-foreground border-0 rounded-xl">
            <Link to="/case-studies">
              <FileText className="w-4 h-4 mr-2" /> Explore Case Studies
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="rounded-xl">
            <Link to="/services">
              Browse Our Services <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>
      </motion.div>
    </div>
  );
}

export default ProjectAnalysisSuccessPage;
