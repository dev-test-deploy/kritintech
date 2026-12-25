import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO, getSEOConfig } from '@/components/SEO';
import { OptimizedImage } from '@/components/OptimizedImage';
import { productsList } from '@/data/productsData';

export function ProductsHubPage() {
  const seo = getSEOConfig('products');

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <SEO {...seo} />

      <section className="relative bg-brand-wash text-white py-24 md:py-28 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.5] pointer-events-none" aria-hidden="true" />
        <div className="container relative z-10 mx-auto text-center max-w-4xl">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="eyebrow mb-5 justify-center text-blue-300"
          >
            Proprietary AI Platforms
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 text-white"
          >
            Intelligent AI Testing Products
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="text-xl text-slate-300 mb-8 leading-relaxed"
          >
            Accelerate release velocity, eliminate flaky locator maintenance, and safeguard autonomous AI agents with Kritin Tech’s flagship software platforms.
          </motion.p>
        </div>
      </section>

      <section className="container mx-auto px-6 py-20 space-y-12">
        {productsList.map((product, index) => (
          <motion.article
            key={product.slug}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="bg-white rounded-3xl shadow-premium border border-slate-200/80 overflow-hidden grid lg:grid-cols-12"
          >
            <div className={`lg:col-span-5 relative min-h-[280px] ${index % 2 === 1 ? 'lg:order-last' : ''}`}>
              <OptimizedImage
                src={product.image}
                alt={`${product.title} — ${product.tagline}`}
                width={900}
                height={600}
                priority={index < 2}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-primary text-white mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  {product.badge}
                </span>
                <p className="text-sm text-slate-200 font-medium">{product.tagline}</p>
              </div>
            </div>

            <div className="lg:col-span-7 p-8 md:p-12 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                  <h2 className="text-3xl font-bold text-slate-900 mb-0">{product.title}</h2>
                  <span className="text-sm font-semibold text-slate-500 bg-slate-100 px-3.5 py-1 rounded-full">
                    Plans from <strong className="text-slate-900">{product.pricing[0].price}</strong>
                  </span>
                </div>
                <p className="text-slate-600 text-lg leading-relaxed mb-6">{product.description}</p>

                <div className="grid sm:grid-cols-2 gap-4 mb-8">
                  {product.features.map((feat) => (
                    <div key={feat.name} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <div>
                        <div className="font-bold text-slate-900 text-sm">{feat.name}</div>
                        <div className="text-xs text-slate-600 leading-relaxed">{feat.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-slate-100">
                <Button asChild className="bg-primary text-white hover:bg-primary/90 rounded-xl px-6">
                  <Link to={`/products/${product.slug}`}>
                    Explore {product.title} &amp; Pricing
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="rounded-xl px-6">
                  <Link to="/contact">Request Live Demo</Link>
                </Button>
              </div>
            </div>
          </motion.article>
        ))}
      </section>
    </div>
  );
}

export default ProductsHubPage;
