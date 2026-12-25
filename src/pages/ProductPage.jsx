import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO, buildCanonicalUrl } from '@/components/SEO';
import { PageHero } from '@/components/site/PageHero';
import { CTABand } from '@/components/site/CTABand';
import { ServiceDiagram } from '@/components/site/ArchitectureDiagrams';
import { productsData } from '@/data/productsData';

export function ProductPage() {
  const { slug } = useParams();
  const product = productsData[slug];

  if (!product) {
    return <Navigate to="/products" replace />;
  }

  const canonicalPath = `/products/${product.slug}`;
  const numericPrices = product.pricing
    .map((p) => Number(String(p.price).replace(/[^0-9]/g, '')))
    .filter((n) => !Number.isNaN(n) && n > 0);

  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: product.title,
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Web, Cloud, Linux, macOS, Windows',
    description: product.description,
    url: buildCanonicalUrl(canonicalPath),
    brand: { '@type': 'Brand', name: 'Kritin Tech' },
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'USD',
      lowPrice: numericPrices.length ? Math.min(...numericPrices) : 499,
      highPrice: numericPrices.length ? Math.max(...numericPrices) : 4999,
      offerCount: product.pricing.length,
    },
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#090E1A]">
      <SEO
        title={`${product.title} — ${product.badge} | Kritin Tech`}
        description={`${product.hero}. ${product.shortDesc}`}
        path={canonicalPath}
        schema={softwareSchema}
      />

      <PageHero
        eyebrow={product.badge}
        title={product.hero}
        description={product.tagline}
        actions={
          <>
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link to="/contact#book">
                Request Live Walkthrough
                <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
              <a href="#pricing">View Licensing Tiers</a>
            </Button>
          </>
        }
      />

      <section className="py-16 md:py-24 bg-alabaster border-b border-slate-200/70 dark:border-white/10">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-8">
              <div className="bg-white dark:bg-[#0D1322] rounded-3xl border border-slate-200/80 dark:border-white/10 p-8">
                <h2 className="text-2xl md:text-3xl font-display font-bold mb-4 text-slate-950 dark:text-white">
                  What is {product.title}?
                </h2>
                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-8">
                  {product.description}
                </p>
                <ServiceDiagram slug={product.slug} />
              </div>

              <div className="bg-white dark:bg-[#0D1322] rounded-3xl border border-slate-200/80 dark:border-white/10 p-8">
                <h3 className="text-xl font-display font-bold mb-4 text-slate-950 dark:text-white">
                  How {product.title} compares
                </h3>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed border-l-2 border-blue-600 dark:border-sky-400 pl-5">
                  {product.comparison}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white dark:bg-[#0D1322] rounded-3xl p-8 border border-slate-200/80 dark:border-white/10 sticky top-28">
              <h3 className="text-2xl font-display font-bold mb-6 text-slate-950 dark:text-white">
                Key capabilities
              </h3>
              <div className="space-y-5 mb-8">
                {product.features.map((feat) => (
                  <div key={feat.name} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h4 className="font-semibold text-slate-950 dark:text-white text-base mb-0.5">
                        {feat.name}
                      </h4>
                      <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                        {feat.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {product.useCases && (
                <div className="border-t border-slate-100 dark:border-white/10 pt-6">
                  <h4 className="font-semibold text-slate-500 dark:text-slate-400 text-xs uppercase tracking-[0.14em] mb-3">
                    Ideal Use Cases
                  </h4>
                  <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    {product.useCases.map((uc) => (
                      <li key={uc} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-sky-400 shrink-0" />
                        {uc}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="py-20 md:py-24 bg-white dark:bg-[#090E1A] scroll-mt-20">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600 dark:text-sky-400 mb-3">
              Standalone Licensing
            </p>
            <h2 className="section-heading font-display font-bold mb-4 text-slate-950 dark:text-white">
              Transparent plans for {product.title}
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
              Also bundled at no extra license fee inside Dedicated Pod &amp; Managed CoE engagements.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto items-stretch">
            {product.pricing.map((plan) => (
              <div
                key={plan.tier}
                className={`rounded-3xl p-8 border flex flex-col ${
                  plan.recommended
                    ? 'bg-[#090E1A] text-white border-white/15 shadow-elevated'
                    : 'bg-[#FAFAF9] dark:bg-[#0D1322] border-slate-200/80 dark:border-white/10'
                }`}
              >
                <div className="mb-6">
                  {plan.recommended && (
                    <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-sky-300 mb-2">
                      Most Popular
                    </span>
                  )}
                  <h3 className={`text-xl font-display font-bold mb-2 ${plan.recommended ? 'text-white' : 'text-slate-950 dark:text-white'}`}>
                    {plan.tier}
                  </h3>
                  <div className={`text-3xl font-display font-extrabold ${plan.recommended ? 'text-white' : 'text-slate-950 dark:text-white'}`}>
                    {plan.price}
                  </div>
                </div>
                <ul className="space-y-3 mb-8 flex-grow">
                  {plan.features.map((feat) => (
                    <li
                      key={feat}
                      className={`flex items-start gap-2.5 text-sm ${
                        plan.recommended ? 'text-slate-200' : 'text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  size="lg"
                  className={plan.recommended ? 'w-full bg-white text-slate-950 hover:bg-slate-100 border-0' : 'w-full'}
                >
                  <Link to="/contact#book">{plan.cta}</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title={`See ${product.title} on your own stack`}
        description="Book a 30-minute sandbox walkthrough with our product engineering team."
        primaryLabel="Book a Walkthrough"
        primaryTo="/contact#book"
      />
    </div>
  );
}

export default ProductPage;
