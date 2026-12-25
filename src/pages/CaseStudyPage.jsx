import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Quote, Layers } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO, buildCanonicalUrl } from '@/components/SEO';
import { OptimizedImage } from '@/components/OptimizedImage';
import { caseStudiesData } from '@/data/caseStudiesData';

export function CaseStudyPage() {
  const { slug } = useParams();
  const study = caseStudiesData.find((item) => item.slug === slug);

  if (!study) {
    return <Navigate to="/case-studies" replace />;
  }

  const canonicalPath = `/case-studies/${study.slug}`;
  const related = caseStudiesData.filter((item) => item.slug !== study.slug).slice(0, 2);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: study.title,
    description: `${study.challenge} ${study.results}`,
    image: study.image,
    url: buildCanonicalUrl(canonicalPath),
    author: {
      '@type': 'Organization',
      name: 'Kritin Tech',
    },
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <SEO
        title={`${study.title} | ${study.industry} Case Study | Kritin Tech`}
        description={`${study.client}: ${study.results}`}
        path={canonicalPath}
        image={study.image}
        type="article"
        schema={articleSchema}
      />

      {/* Hero */}
      <section className="relative bg-slate-900 text-white py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <OptimizedImage
            src={study.image}
            alt={study.title}
            width={1600}
            height={700}
            priority
            className="w-full h-full object-cover opacity-30"
          />
          <div className="image-overlay-gradient" />
        </div>

        <div className="container relative z-10 mx-auto max-w-4xl">
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="bg-primary text-white text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full">
              {study.industry}
            </span>
            <span className="text-slate-300 text-sm font-medium">Client: {study.client}</span>
            {study.duration && (
              <span className="text-slate-400 text-sm">• Engagement: {study.duration}</span>
            )}
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-10 leading-tight">
            {study.title}
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {study.metrics.map((metric) => (
              <div
                key={metric.label}
                className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-6 text-center"
              >
                <div className="text-3xl md:text-4xl font-extrabold text-blue-400 mb-1">
                  {metric.value}
                </div>
                <div className="text-sm text-slate-200 font-medium">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="container mx-auto px-6 py-16 max-w-5xl">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-10">
            <section className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-slate-100">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">1. The Business Challenge</h2>
              <p className="text-slate-600 text-lg leading-relaxed">{study.challenge}</p>
            </section>

            <section className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-slate-100">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                2. Kritin Tech’s Engineering Solution
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-6">{study.solution}</p>
              {study.technologies && (
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-2">
                    <Layers className="w-4 h-4 text-primary" />
                    Platforms &amp; Technologies Deployed
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {study.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="bg-blue-50 text-blue-800 border border-blue-200 text-xs font-bold px-3 py-1.5 rounded-lg"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </section>

            <section className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-slate-100">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                3. Verified Production Results
              </h2>
              <div className="flex items-start gap-3 bg-green-50/70 border border-green-200 p-6 rounded-2xl">
                <CheckCircle2 className="w-6 h-6 text-green-600 shrink-0 mt-0.5" />
                <p className="text-slate-800 text-lg font-medium leading-relaxed">{study.results}</p>
              </div>
            </section>

            {study.testimonial && (
              <section className="bg-brand-wash text-white p-8 md:p-10 rounded-3xl shadow-premium-lg relative overflow-hidden">
                <Quote className="w-12 h-12 text-blue-400/30 mb-4" aria-hidden="true" />
                <p className="text-xl italic text-slate-100 leading-relaxed mb-6">
                  “{study.testimonial.quote}”
                </p>
                <div>
                  <div className="font-bold text-white">{study.testimonial.author}</div>
                  <div className="text-sm text-blue-300">{study.testimonial.title}</div>
                </div>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-1 space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 sticky top-28">
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Facing a Similar Engineering Challenge?
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                Our Principal Quality Architects can audit your pipeline and design a custom proof-of-concept in 72 hours.
              </p>
              <Button
                asChild
                className="w-full bg-primary text-white hover:bg-primary/90 font-bold py-6 h-auto rounded-xl mb-3"
              >
                <Link to="/project-analysis">
                  Start Free QE Assessment <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full py-5 h-auto rounded-xl font-semibold">
                <Link to="/roi-calculator">Calculate Your QA Savings</Link>
              </Button>

              {related.length > 0 && (
                <div className="mt-8 pt-6 border-t border-slate-100">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
                    More Case Studies
                  </h4>
                  <div className="space-y-4">
                    {related.map((item) => (
                      <Link
                        key={item.slug}
                        to={`/case-studies/${item.slug}`}
                        className="block group"
                      >
                        <div className="text-xs font-semibold text-primary mb-0.5">
                          {item.industry}
                        </div>
                        <div className="text-sm font-bold text-slate-800 group-hover:text-primary transition-colors">
                          {item.title}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default CaseStudyPage;
