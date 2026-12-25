import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO, getSEOConfig } from '@/components/SEO';
import { PageHero } from '@/components/site/PageHero';
import { CTABand } from '@/components/site/CTABand';
import { ServiceDiagram } from '@/components/site/ArchitectureDiagrams';
import { productsList } from '@/data/productsData';

export function ProductsHubPage() {
  const seo = getSEOConfig('products');

  return (
    <div className="min-h-screen bg-white dark:bg-[#0A0C10]">
      <SEO {...seo} />

      <PageHero
        eyebrow="Proprietary Accelerators"
        title="Software platforms built inside real enterprise engagements"
        description="Included directly in managed engagements—or licensed standalone so your engineering team starts from working infrastructure instead of a blank repository."
      />

      <section className="py-16 md:py-24 bg-alabaster border-b border-slate-200/70 dark:border-white/10">
        <div className="container mx-auto px-6 space-y-8">
          {productsList.map((product, index) => (
            <article
              key={product.slug}
              className="bg-white dark:bg-[#11141B] rounded-3xl border border-slate-200/80 dark:border-white/10 overflow-hidden grid lg:grid-cols-12 gap-0"
            >
              <div
                className={`lg:col-span-5 p-6 sm:p-8 flex flex-col justify-center bg-[#FAFAF9] dark:bg-white/[0.02] border-b lg:border-b-0 ${
                  index % 2 === 1 ? 'lg:order-last lg:border-l' : 'lg:border-r'
                } border-slate-200/70 dark:border-white/10`}
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-sky-400 mb-4">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  {product.badge}
                </span>
                <ServiceDiagram slug={product.slug} />
              </div>

              <div className="lg:col-span-7 p-8 md:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <h2 className="text-2xl md:text-3xl font-display font-bold text-slate-950 dark:text-white mb-0">
                      {product.title}
                    </h2>
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-white/10 px-3 py-1.5 rounded-full">
                      Standalone from <strong className="text-slate-950 dark:text-white">{product.pricing[0].price}</strong>
                    </span>
                  </div>
                  <p className="text-sm font-medium text-blue-600 dark:text-sky-400 mb-4">{product.tagline}</p>
                  <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed mb-6">
                    {product.description}
                  </p>

                  <div className="grid sm:grid-cols-2 gap-3.5 mb-8">
                    {product.features.map((feat) => (
                      <div key={feat.name} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1" aria-hidden="true" />
                        <div>
                          <div className="font-semibold text-slate-900 dark:text-white text-sm">{feat.name}</div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{feat.desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-slate-100 dark:border-white/10">
                  <Button asChild>
                    <Link to={`/products/${product.slug}`}>
                      Explore {product.title}
                      <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link to="/contact#book">Request Live Walkthrough</Link>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CTABand
        title="Unsure whether to license or embed a pod?"
        description="We can walk through your current tooling and model build vs. buy savings in 30 minutes."
        primaryLabel="Book a Walkthrough"
        primaryTo="/contact#book"
        secondaryLabel="Open ROI Calculator"
        secondaryTo="/roi-calculator"
      />
    </div>
  );
}

export default ProductsHubPage;
