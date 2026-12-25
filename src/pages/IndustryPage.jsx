import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO } from '@/components/SEO';
import { OptimizedImage } from '@/components/OptimizedImage';
import { industriesData } from '@/data/industriesData';

export function IndustryPage() {
  const { slug } = useParams();
  const industry = industriesData[slug];

  if (!industry) {
    return <Navigate to="/industries" replace />;
  }

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title={`Quality Engineering for ${industry.name} | Kritin Tech`}
        description={`${industry.hero}. ${industry.description}`}
        path={`/industries/${industry.slug}`}
        image={industry.image}
      />

      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <OptimizedImage
            src={industry.image}
            alt={`Quality Engineering for ${industry.name}`}
            width={1600}
            height={700}
            priority
            className="w-full h-full object-cover opacity-35"
          />
          <div className="image-overlay-gradient" />
        </div>
        <div className="container relative z-10 mx-auto px-6 max-w-4xl">
          <span className="inline-block text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full bg-primary/20 text-blue-300 border border-primary/30 mb-5">
            {industry.name}
          </span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-6 leading-tight text-white drop-shadow-lg"
          >
            {industry.hero}
          </motion.h1>
          <p className="text-xl text-slate-200 mb-8 max-w-2xl leading-relaxed">
            {industry.description}
          </p>
          <Button
            asChild
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 border-0 rounded-xl px-8 py-6 h-auto font-bold"
          >
            <Link to="/project-analysis">
              Schedule a {industry.shortName} QA Consultation
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-3xl font-bold mb-8 text-slate-900">
              {industry.shortName} Industry Challenges
            </h2>
            <div className="space-y-5 mb-12">
              {industry.challenges.map((challenge) => (
                <div
                  key={challenge}
                  className="bg-red-50/80 p-6 rounded-2xl border border-red-100"
                >
                  <p className="text-lg text-slate-800 font-medium">{challenge}</p>
                </div>
              ))}
            </div>
            <OptimizedImage
              src="https://images.unsplash.com/photo-1602052577122-f73b9710adba"
              alt={`${industry.name} quality assurance methodology and lab`}
              width={800}
              height={450}
              className="w-full h-64 object-cover rounded-3xl shadow-md border border-slate-200"
            />
          </div>

          <div className="sticky top-28">
            <h2 className="text-3xl font-bold mb-8 text-slate-900">Kritin Tech Solutions</h2>
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 mb-10">
              <ul className="space-y-4">
                {industry.solutions.map((sol) => (
                  <li key={sol} className="flex items-start text-lg font-bold text-slate-800">
                    <CheckCircle2 className="w-6 h-6 text-primary mr-4 shrink-0 mt-1" aria-hidden="true" />
                    <span>{sol}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-primary/10 p-8 rounded-3xl border border-primary/20">
              <h3 className="text-xl font-bold text-primary mb-4">Featured Success Story</h3>
              <p className="text-lg text-slate-700 italic mb-6">“{industry.caseStudy}”</p>
              <Link
                to={
                  industry.caseStudySlug
                    ? `/case-studies/${industry.caseStudySlug}`
                    : '/case-studies'
                }
                className="text-primary font-bold inline-flex items-center hover:underline"
              >
                Read Full Case Study
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-primary py-20 text-center text-primary-foreground">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold mb-6 text-white">
            Ready to secure and scale your {industry.shortName} platform?
          </h2>
          <Button
            asChild
            size="lg"
            variant="secondary"
            className="text-primary font-bold rounded-xl px-8 py-6 h-auto text-base"
          >
            <Link to="/contact">Contact Our Industry Experts</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

export default IndustryPage;
