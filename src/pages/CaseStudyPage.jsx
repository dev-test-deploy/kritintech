import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Layers, ShieldCheck } from 'lucide-react';
import { SEO, buildCanonicalUrl } from '@/components/SEO';
import { PageHero } from '@/components/site/PageHero';
import { CTABand } from '@/components/site/CTABand';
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
    url: buildCanonicalUrl(canonicalPath),
    author: { '@type': 'Organization', name: 'Kritin Tech' },
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#0A0C10]">
      <SEO
        title={`${study.title} | ${study.industry} Case Study | Kritin Tech`}
        description={`${study.client}: ${study.results}`}
        path={canonicalPath}
        type="article"
        schema={articleSchema}
      />

      <PageHero
        eyebrow={`${study.industry}${study.duration ? ` • ${study.duration}` : ''}`}
        title={study.title}
        description={`NDA-protected engagement for ${study.client} — ${study.serviceCategory}.`}
        metrics={study.metrics.map((m) => ({ value: m.value, label: m.label }))}
      />

      <section className="py-16 md:py-24 bg-alabaster border-b border-slate-200/70 dark:border-white/10">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-6">
              <div className="bg-white dark:bg-[#11141B] p-8 rounded-[4px] border border-slate-200/80 dark:border-white/10">
                <p className="font-mono text-xs text-slate-400 mb-2">01 • CHALLENGE</p>
                <h2 className="text-2xl font-display font-bold text-slate-950 dark:text-white mb-4">
                  The problem to solve
                </h2>
                <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed">
                  {study.challenge}
                </p>
              </div>

              <div className="bg-white dark:bg-[#11141B] p-8 rounded-[4px] border border-slate-200/80 dark:border-white/10">
                <p className="font-mono text-xs text-slate-400 mb-2">02 • APPROACH</p>
                <h2 className="text-2xl font-display font-bold text-slate-950 dark:text-white mb-4">
                  What we engineered
                </h2>
                <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed mb-6">
                  {study.solution}
                </p>
                {study.technologies && (
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400 mb-3 flex items-center gap-2">
                      <Layers className="w-3.5 h-3.5 text-blue-600 dark:text-sky-400" aria-hidden="true" />
                      Stack &amp; Accelerators
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {study.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200 text-xs font-medium px-3 py-1.5 rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="bg-white dark:bg-[#11141B] p-8 rounded-[4px] border border-slate-200/80 dark:border-white/10">
                <p className="font-mono text-xs text-emerald-600 dark:text-emerald-400 mb-2">03 • OUTCOME</p>
                <h2 className="text-2xl font-display font-bold text-slate-950 dark:text-white mb-4">
                  Measured production results
                </h2>
                <div className="flex items-start gap-3 bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-400/20 p-5 rounded-[4px]">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-slate-800 dark:text-slate-200 text-base leading-relaxed font-medium">
                    {study.results}
                  </p>
                </div>
              </div>

              {study.testimonial && (
                <blockquote className="bg-[#F6F6F4] dark:bg-[#11141B] text-[#111317] dark:text-white p-8 md:p-10 rounded-[4px] border-l-2 border-[#111317] dark:border-white border-y border-r border-y-slate-200 border-r-slate-200 dark:border-y-white/10 dark:border-r-white/10">
                  <p className="text-lg sm:text-xl text-[#111317] dark:text-slate-100 leading-relaxed mb-6">
                    “{study.testimonial.quote}”
                  </p>
                  <footer className="flex items-center gap-3 text-sm">
                    <ShieldCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                    <div>
                      <div className="font-semibold text-[#111317] dark:text-white">{study.testimonial.author}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">{study.testimonial.title}</div>
                    </div>
                  </footer>
                </blockquote>
              )}
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-white dark:bg-[#11141B] p-7 rounded-[4px] border border-slate-200/80 dark:border-white/10 sticky top-28 space-y-5">
                <h3 className="text-lg font-display font-bold text-slate-950 dark:text-white mb-0">
                  Facing a similar challenge?
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Our principal architects can review your current pipeline and outline a practical plan in 30 minutes.
                </p>
                <Link
                  to="/contact#book"
                  className="inline-flex items-center justify-center w-full rounded-full bg-slate-950 dark:bg-white text-white dark:text-slate-950 font-semibold text-sm py-3 min-h-[44px] hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors"
                >
                  Book a Consultation
                  <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white dark:bg-[#0A0C10]">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="text-2xl font-display font-bold text-slate-950 dark:text-white mb-6">
            More client case studies
          </h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/case-studies/${item.slug}`}
                className="group p-7 rounded-[4px] bg-[#FAFAF9] dark:bg-[#11141B] border border-slate-200/80 dark:border-white/10 hover:border-slate-300 transition-all"
              >
                <span className="text-xs font-semibold text-blue-600 dark:text-sky-400">
                  {item.industry}
                </span>
                <h3 className="text-lg font-display font-bold text-slate-950 dark:text-white mt-2 mb-3 group-hover:text-blue-600 dark:group-hover:text-sky-400">
                  {item.title}
                </h3>
                <span className="text-sm font-semibold text-slate-900 dark:text-white inline-flex items-center">
                  Read case study <ArrowRight className="w-4 h-4 ml-1.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </div>
  );
}

export default CaseStudyPage;
