import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO } from '@/components/SEO';
import { OptimizedImage } from '@/components/OptimizedImage';
import { caseStudiesData } from '@/data/caseStudiesData';

export function CaseStudiesHubPage() {
  const [selectedIndustry, setSelectedIndustry] = useState('All');
  const industries = ['All', ...new Set(caseStudiesData.map((cs) => cs.industry))];

  const filteredStudies =
    selectedIndustry === 'All'
      ? caseStudiesData
      : caseStudiesData.filter((cs) => cs.industry === selectedIndustry);

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <SEO
        title="Client Case Studies & Verified QA Outcomes | Kritin Tech"
        description="Explore how Fortune 500 enterprises, FinTech leaders, OTT broadcasters, and AI pioneers achieve 70% faster releases and 99.99% uptime with Kritin Tech."
        path="/case-studies"
      />

      <section className="relative bg-brand-wash text-white py-24 md:py-28 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.5] pointer-events-none" aria-hidden="true" />
        <div className="container relative z-10 mx-auto text-center max-w-4xl">
          <span className="eyebrow mb-5 justify-center text-blue-300">Proven Enterprise Impact</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 text-white">
            Client Case Studies
          </h1>
          <p className="text-xl text-slate-300 leading-relaxed">
            Real-world engineering challenges, architectures, and quantified ROI across OTT, FinTech, Healthcare, IoT, and Agentic AI.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-6 py-16">
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {industries.map((ind) => (
            <button
              key={ind}
              type="button"
              onClick={() => setSelectedIndustry(ind)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                selectedIndustry === ind
                  ? 'bg-primary text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {ind}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredStudies.map((study, idx) => (
            <motion.article
              key={study.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (idx % 3) * 0.08 }}
              className="bg-white rounded-3xl shadow-premium hover:shadow-premium-lg border border-slate-200 overflow-hidden flex flex-col group transition-all duration-300 hover:-translate-y-1"
            >
              <Link to={`/case-studies/${study.slug}`} className="h-52 relative overflow-hidden bg-slate-200 block">
                <OptimizedImage
                  src={study.image}
                  alt={study.title}
                  width={800}
                  height={450}
                  priority={idx < 3}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />
                <span className="absolute top-4 left-4 bg-white/95 text-slate-900 text-xs font-bold px-3 py-1 rounded-full">
                  {study.industry}
                </span>
                <div className="absolute bottom-4 left-4 right-4 flex gap-3">
                  {study.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="bg-slate-900/80 backdrop-blur-sm border border-white/15 rounded-xl px-3 py-1.5 text-white"
                    >
                      <div className="text-base font-extrabold text-blue-400">{m.value}</div>
                      <div className="text-[11px] text-slate-300">{m.label}</div>
                    </div>
                  ))}
                </div>
              </Link>

              <div className="p-8 flex flex-col flex-grow">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  {study.client}
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-primary transition-colors">
                  <Link to={`/case-studies/${study.slug}`}>{study.title}</Link>
                </h2>
                <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow">
                  {study.challenge}
                </p>
                <Link
                  to={`/case-studies/${study.slug}`}
                  className="text-primary font-bold inline-flex items-center hover:underline mt-auto"
                >
                  Read Full Case Study
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-16 bg-brand-wash text-white rounded-3xl p-10 md:p-14 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Want Similar Results for Your Engineering Organization?
          </h2>
          <p className="text-slate-300 max-w-2xl mx-auto mb-8">
            Start a free Quality Engineering &amp; AI Readiness Assessment to get a custom ROI projection.
          </p>
          <Button asChild size="lg" className="bg-white text-slate-900 hover:bg-slate-100 font-bold rounded-xl px-8 py-6 h-auto">
            <Link to="/project-analysis">
              Start Free QE Assessment <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

export default CaseStudiesHubPage;
