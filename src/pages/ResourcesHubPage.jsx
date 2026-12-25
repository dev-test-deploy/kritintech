import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calculator, ClipboardCheck, FileCheck2, BookOpen, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO } from '@/components/SEO';
import { OptimizedImage } from '@/components/OptimizedImage';
import { resourcesData } from '@/data/contentData';

export function ResourcesHubPage() {
  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <SEO
        title="Quality Engineering Resources, ROI Calculator & Checklists | Kritin Tech"
        description="Access Kritin Tech’s interactive QA Automation ROI Calculator, 5-Level QE Maturity Assessment Quiz, 25-Point OTT Streaming QA Checklist, and technical guides."
        path="/resources"
      />

      <section className="relative bg-brand-wash text-white py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.5] pointer-events-none" aria-hidden="true" />
        <div className="container relative z-10 mx-auto max-w-4xl text-center">
          <span className="eyebrow mb-4 justify-center text-blue-300">Engineering Toolkit</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6">
            Resources, Assessments &amp; Tools
          </h1>
          <p className="text-xl text-slate-300 leading-relaxed">
            Interactive calculators, maturity diagnostics, and production checklists designed for CTOs, VPs of Engineering, and QA Directors.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-6 py-16 space-y-16">
        {/* Featured Interactive Tools */}
        <div>
          <span className="eyebrow mb-3">Interactive diagnostics</span>
          <h2 className="text-3xl font-bold text-slate-900 mb-8">
            Interactive Calculators &amp; Checklists
          </h2>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* ROI Calculator Card */}
            <div className="bg-brand-wash text-white rounded-3xl p-8 shadow-premium-lg flex flex-col justify-between relative overflow-hidden">
              <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" aria-hidden="true" />
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-white/10 text-blue-300 flex items-center justify-center mb-6">
                  <Calculator className="w-6 h-6" />
                </div>
                <span className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-primary/30 text-blue-200 mb-3">
                  Interactive Financial Model
                </span>
                <h3 className="text-2xl font-bold text-white mb-3">
                  AI Test Automation ROI Calculator
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  Calculate your exact annual cost savings, hours reclaimed, and payback timeline when migrating from manual or legacy QA to AutoMagiQ™.
                </p>
              </div>
              <Button
                asChild
                className="relative z-10 bg-white text-slate-900 hover:bg-slate-100 font-bold w-full py-6 h-auto rounded-xl"
              >
                <Link to="/roi-calculator">
                  Launch ROI Calculator <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>

            {/* Dynamic Resources from resourcesData */}
            {resourcesData.map((res) => (
              <div
                key={res.slug}
                className="bg-white rounded-3xl shadow-premium border border-slate-200 overflow-hidden flex flex-col group"
              >
                <div className="h-48 relative overflow-hidden bg-slate-200">
                  <OptimizedImage
                    src={res.image}
                    alt={res.title}
                    width={800}
                    height={400}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                    {res.badge || res.type}
                  </span>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-primary transition-colors">
                    {res.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow">
                    {res.description}
                  </p>
                  <Button
                    asChild
                    className="w-full bg-slate-900 text-white hover:bg-primary font-bold py-5 h-auto rounded-xl mt-auto"
                  >
                    <Link to={`/resources/${res.slug}`}>
                      Open {res.type} <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Knowledge Hub Links */}
        <div className="grid md:grid-cols-3 gap-6 pt-8 border-t border-slate-200">
          <Link
            to="/blog"
            className="bg-white p-8 rounded-2xl border border-slate-200 hover:border-primary/40 hover:shadow-md transition-all group"
          >
            <BookOpen className="w-8 h-8 text-primary mb-4" />
            <h3 className="text-xl font-bold text-slate-900 group-hover:text-primary mb-2">
              Engineering Blog &amp; 2026 Guides
            </h3>
            <p className="text-sm text-slate-600 mb-4">
              12+ deep technical articles on Agentic AI testing, Playwright vs Cypress, OTT VMAF, and FinTech PCI-DSS.
            </p>
            <span className="text-primary font-bold text-sm inline-flex items-center">
              Browse Articles <ArrowRight className="w-4 h-4 ml-1.5" />
            </span>
          </Link>

          <Link
            to="/case-studies"
            className="bg-white p-8 rounded-2xl border border-slate-200 hover:border-primary/40 hover:shadow-md transition-all group"
          >
            <FileCheck2 className="w-8 h-8 text-primary mb-4" />
            <h3 className="text-xl font-bold text-slate-900 group-hover:text-primary mb-2">
              Verified Client Case Studies
            </h3>
            <p className="text-sm text-slate-600 mb-4">
              See how enterprise teams cut testing cycles by 70% and scaled to 20M+ concurrent users.
            </p>
            <span className="text-primary font-bold text-sm inline-flex items-center">
              View Case Studies <ArrowRight className="w-4 h-4 ml-1.5" />
            </span>
          </Link>

          <Link
            to="/testimonials"
            className="bg-white p-8 rounded-2xl border border-slate-200 hover:border-primary/40 hover:shadow-md transition-all group"
          >
            <Award className="w-8 h-8 text-primary mb-4" />
            <h3 className="text-xl font-bold text-slate-900 group-hover:text-primary mb-2">
              Client Testimonials &amp; Reviews
            </h3>
            <p className="text-sm text-slate-600 mb-4">
              Read feedback from CTOs, VPs of Engineering, and QA Directors across global enterprises.
            </p>
            <span className="text-primary font-bold text-sm inline-flex items-center">
              Read Testimonials <ArrowRight className="w-4 h-4 ml-1.5" />
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ResourcesHubPage;
