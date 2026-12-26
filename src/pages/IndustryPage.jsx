import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO } from '@/components/SEO';
import { PageHero } from '@/components/site/PageHero';
import { CTABand } from '@/components/site/CTABand';
import { QualityLabDiagram } from '@/components/site/ArchitectureDiagrams';
import { industriesData } from '@/data/industriesData';

export function IndustryPage() {
  const { slug } = useParams();
  const industry = industriesData[slug];

  if (!industry) {
    return <Navigate to="/industries" replace />;
  }

  return (
    <div className="min-h-screen bg-white dark:bg-[#0A0C10]">
      <SEO
        title={`Quality Engineering for ${industry.name} | Kritin Tech`}
        description={`${industry.hero}. ${industry.description}`}
        path={`/industries/${industry.slug}`}
      />

      <PageHero
        eyebrow={industry.name}
        title={industry.hero}
        description={industry.description}
        actions={
          <Button asChild size="lg">
            <Link to="/contact#book">
              Schedule a {industry.shortName} Call
              <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
            </Link>
          </Button>
        }
      />

      <section className="py-16 md:py-24 bg-alabaster border-b border-slate-200/70 dark:border-white/10">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600 dark:text-sky-400 mb-2">
                  Industry Risks
                </p>
                <h2 className="text-2xl md:text-3xl font-display font-bold text-slate-950 dark:text-white mb-6">
                  {industry.shortName} engineering challenges
                </h2>
                <div className="space-y-4">
                  {industry.challenges.map((challenge) => (
                    <div
                      key={challenge}
                      className="flex items-start gap-3 bg-white dark:bg-[#11141B] p-5 rounded-[4px] border border-slate-200/80 dark:border-white/10"
                    >
                      <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" aria-hidden="true" />
                      <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                        {challenge}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white dark:bg-[#11141B] p-6 rounded-[4px] border border-slate-200/80 dark:border-white/10">
                <QualityLabDiagram />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6 sticky top-28">
              <div className="bg-white dark:bg-[#11141B] p-8 rounded-[4px] border border-slate-200/80 dark:border-white/10">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-600 dark:text-emerald-400 mb-2">
                  Our Approach
                </p>
                <h2 className="text-2xl md:text-3xl font-display font-bold text-slate-950 dark:text-white mb-6">
                  How Kritin Tech helps
                </h2>
                <ul className="space-y-4">
                  {industry.solutions.map((sol) => (
                    <li key={sol} className="flex items-start gap-3 text-base text-slate-800 dark:text-slate-200 font-medium">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{sol}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#F6F6F4] dark:bg-[#11141B] text-[#111317] dark:text-white p-8 rounded-[4px] border-l-2 border-[#111317] dark:border-white border-y border-r border-y-slate-200 border-r-slate-200 dark:border-y-white/10 dark:border-r-white/10">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400 mb-3">
                  / REPRESENTATIVE OUTCOME
                </p>
                <p className="text-base sm:text-lg text-[#111317] dark:text-slate-100 leading-relaxed mb-6">
                  “{industry.caseStudy}”
                </p>
                <Link
                  to={industry.caseStudySlug ? `/case-studies/${industry.caseStudySlug}` : '/case-studies'}
                  className="inline-flex items-center text-sm font-medium text-[#111317] dark:text-white underline underline-offset-4 decoration-slate-400"
                >
                  Read case study
                  <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABand
        title={`Ready to scale your ${industry.shortName} platform safely?`}
        description="Speak directly with our principal architects about your compliance and reliability roadmap."
      />
    </div>
  );
}

export default IndustryPage;
