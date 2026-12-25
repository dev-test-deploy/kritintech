import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Home, Compass } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO } from '@/components/SEO';

export function NotFoundPage() {
  return (
    <div className="min-h-[75vh] bg-alabaster flex items-center justify-center py-20 px-6">
      <SEO
        title="404 — Page Not Found | Kritin Tech"
        description="The page you are looking for could not be found. Explore Kritin Tech’s QA Services, AI Testing Products, and Agentic AI Solutions."
        noindex={true}
      />

      <div className="bg-white dark:bg-[#0D1322] rounded-3xl shadow-soft border border-slate-200/80 dark:border-white/10 p-10 md:p-14 max-w-2xl w-full text-center">
        <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white flex items-center justify-center mx-auto mb-6">
          <Compass className="w-7 h-7" aria-hidden="true" />
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600 dark:text-sky-400 mb-2">
          Error 404
        </p>
        <h1 className="text-3xl md:text-4xl font-display font-extrabold text-slate-950 dark:text-white mb-4">
          Page not found
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg mb-8 leading-relaxed">
          We couldn’t find that page. Use the links below to explore our AI assurance, quality engineering services, or calculators.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-10">
          <Button asChild size="lg">
            <Link to="/">
              <Home className="w-4 h-4 mr-2" aria-hidden="true" /> Return Home
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to="/services">
              Explore Services <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <div className="border-t border-slate-100 dark:border-white/10 pt-6 flex flex-wrap justify-center gap-6 text-sm font-medium text-blue-600 dark:text-sky-400">
          <Link to="/products" className="hover:underline">Accelerators</Link>
          <Link to="/agentic-ai-solutions" className="hover:underline">Agentic AI</Link>
          <Link to="/roi-calculator" className="hover:underline">ROI Calculator</Link>
          <Link to="/contact" className="hover:underline">Contact</Link>
        </div>
      </div>
    </div>
  );
}

export default NotFoundPage;
