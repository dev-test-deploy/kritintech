import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Home, Compass } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO } from '@/components/SEO';

export function NotFoundPage() {
  return (
    <div className="min-h-[75vh] bg-slate-50 flex items-center justify-center py-20 px-6">
      <SEO
        title="404 — Page Not Found | Kritin Tech"
        description="The page you are looking for could not be found. Explore Kritin Tech’s QA Services, AI Testing Products, and Agentic AI Solutions."
        noindex={true}
      />

      <div className="bg-white rounded-3xl shadow-premium border border-slate-200 p-10 md:p-14 max-w-2xl w-full text-center">
        <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-6">
          <Compass className="w-8 h-8" aria-hidden="true" />
        </div>
        <span className="text-xs font-bold uppercase tracking-widest text-primary block mb-2">
          Error 404
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
          Page Not Found
        </h1>
        <p className="text-slate-600 text-lg mb-8 leading-relaxed">
          We couldn’t find the URL you requested. Use the links below to explore our Quality Engineering services, AI platforms, or technical resources.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <Button asChild size="lg" className="bg-primary text-white hover:bg-primary/90 rounded-xl font-bold">
            <Link to="/">
              <Home className="w-4 h-4 mr-2" /> Return to Homepage
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="rounded-xl font-bold">
            <Link to="/services">
              Explore QA Services <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>

        <div className="border-t border-slate-100 pt-6 flex flex-wrap justify-center gap-6 text-sm font-semibold text-primary">
          <Link to="/products" className="hover:underline">
            AI Testing Products
          </Link>
          <Link to="/agentic-ai-solutions" className="hover:underline">
            Agentic AI Solutions
          </Link>
          <Link to="/roi-calculator" className="hover:underline">
            ROI Calculator
          </Link>
          <Link to="/contact" className="hover:underline">
            Contact Sales
          </Link>
        </div>
      </div>
    </div>
  );
}

export default NotFoundPage;
