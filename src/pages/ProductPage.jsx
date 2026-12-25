import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO, buildCanonicalUrl } from '@/components/SEO';
import { OptimizedImage } from '@/components/OptimizedImage';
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
    brand: {
      '@type': 'Brand',
      name: 'Kritin Tech',
    },
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'USD',
      lowPrice: numericPrices.length ? Math.min(...numericPrices) : 499,
      highPrice: numericPrices.length ? Math.max(...numericPrices) : 4999,
      offerCount: product.pricing.length,
    },
  };

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title={`${product.title} — ${product.badge} | Kritin Tech`}
        description={`${product.hero}. ${product.shortDesc}`}
        path={canonicalPath}
        image={product.image}
        schema={softwareSchema}
      />

      {/* Hero Section */}
      <section className="bg-slate-900 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <OptimizedImage
            src={product.image}
            alt={`${product.title} platform dashboard`}
            width={1600}
            height={700}
            priority
            className="w-full h-full object-cover opacity-35"
          />
          <div className="image-overlay-gradient" />
        </div>

        <div className="container mx-auto px-6 text-center max-w-4xl relative z-10">
          <span className="inline-block text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full bg-primary/20 text-blue-300 border border-primary/30 mb-6">
            {product.badge}
          </span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white drop-shadow-2xl"
          >
            {product.hero}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl text-slate-200 font-medium mb-10"
          >
            {product.tagline}
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 border-0 rounded-xl px-8 py-6 h-auto text-base font-bold"
            >
              <Link to="/contact">Request a Live Demo</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="text-slate-900 hover:text-slate-900 bg-white hover:bg-slate-100 border-0 rounded-xl px-8 py-6 h-auto text-base font-bold"
            >
              <a href="#pricing">View Pricing Tiers</a>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Product Overview & Features */}
      <section className="container mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-16 mb-12 items-start">
          <div>
            <h2 className="text-3xl font-bold mb-6 text-slate-900">What is {product.title}?</h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">{product.description}</p>

            <OptimizedImage
              src={product.secondaryImage || product.image}
              alt={`${product.title} automated testing architecture`}
              width={800}
              height={450}
              className="w-full h-64 object-cover rounded-2xl mb-8 shadow-md"
            />

            <h3 className="text-xl font-bold mb-4 text-slate-900">How {product.title} Compares</h3>
            <div className="bg-slate-50 border-l-4 border-primary p-6 rounded-r-xl mb-8">
              <p className="text-slate-700 italic leading-relaxed">{product.comparison}</p>
            </div>

            {product.testimonial && (
              <div className="bg-blue-50/70 border border-blue-200 p-6 rounded-2xl">
                <p className="text-slate-800 font-medium italic mb-3">
                  “{product.testimonial.quote}”
                </p>
                <div className="text-sm font-bold text-primary">— {product.testimonial.author}</div>
              </div>
            )}
          </div>

          <div className="bg-slate-50 rounded-3xl p-8 md:p-10 border border-slate-100 sticky top-28">
            <h3 className="text-2xl font-bold mb-8 text-slate-900">Key Capabilities</h3>
            <div className="space-y-6 mb-10">
              {product.features.map((feat) => (
                <div key={feat.name} className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-primary mr-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg mb-1">{feat.name}</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">{feat.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {product.useCases && (
              <div className="border-t border-slate-200 pt-6">
                <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wider mb-4">
                  Ideal Enterprise Use Cases
                </h4>
                <ul className="space-y-2.5 text-sm text-slate-700">
                  {product.useCases.map((uc) => (
                    <li key={uc} className="flex items-center gap-2 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      {uc}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="bg-slate-50 py-24 scroll-mt-20 border-t border-slate-200/60">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">
              Transparent Pricing for {product.title}
            </h2>
            <p className="text-xl text-slate-600">
              Scale your Quality Engineering effortlessly with predictable monthly or annual plans.
            </p>
          </div>

          <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch justify-center">
            {product.pricing.map((plan) => (
              <div
                key={plan.tier}
                className={`bg-white rounded-3xl p-8 shadow-lg border relative flex flex-col ${
                  plan.recommended
                    ? 'border-primary ring-2 ring-primary/20 lg:scale-105 z-10'
                    : 'border-slate-200'
                }`}
              >
                {plan.recommended && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-bold shadow-md">
                    Most Popular
                  </div>
                )}
                <div className="text-center mb-8 pt-4">
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">{plan.tier}</h3>
                  <div className="text-4xl font-black text-slate-900">{plan.price}</div>
                </div>
                <ul className="space-y-4 mb-8 flex-grow">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start text-slate-700 font-medium text-sm">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  size="lg"
                  className={`w-full rounded-xl py-6 h-auto font-bold ${
                    plan.recommended
                      ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                      : 'bg-slate-900 text-white hover:bg-slate-800'
                  }`}
                >
                  <Link to="/contact">{plan.cta}</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-slate-900 py-20 text-center text-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold mb-6 text-white">
            Ready to transform your QA with {product.title}?
          </h2>
          <p className="text-slate-300 max-w-2xl mx-auto mb-8 text-lg">
            Schedule a personalized 30-minute sandbox walkthrough with our product engineering team.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 border-0 rounded-xl px-8 py-6 h-auto font-bold text-base"
          >
            <Link to="/contact">
              Request Your Custom Demo Today
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

export default ProductPage;
