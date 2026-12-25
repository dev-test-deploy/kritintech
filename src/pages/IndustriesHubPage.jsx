import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SEO, getSEOConfig } from '@/components/SEO';
import { OptimizedImage } from '@/components/OptimizedImage';
import { industriesList } from '@/data/industriesData';

export function IndustriesHubPage() {
  const seo = getSEOConfig('industries');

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
            Domain Expertise
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 text-white"
          >
            Industry-Specific Quality Engineering
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="text-xl text-slate-300 leading-relaxed"
          >
            Regulatory compliance, domain-specific test matrices, and specialized AI safety frameworks tailored to your industry.
          </motion.p>
        </div>
      </section>

      <section className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industriesList.map((ind, idx) => (
            <motion.article
              key={ind.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (idx % 3) * 0.08 }}
              className="bg-white rounded-2xl shadow-premium hover:shadow-premium-lg border border-slate-200 overflow-hidden flex flex-col group transition-all duration-300 hover:-translate-y-1"
            >
              <div className="h-48 relative overflow-hidden bg-slate-200">
                <OptimizedImage
                  src={ind.image}
                  alt={`${ind.name} Quality Engineering`}
                  width={800}
                  height={400}
                  priority={idx < 3}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-slate-900/25 transition-colors" />
                <span className="absolute bottom-4 left-4 bg-white/95 text-slate-900 text-xs font-bold px-3 py-1 rounded-full">
                  {ind.shortName}
                </span>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h2 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-primary transition-colors">
                  {ind.name}
                </h2>
                <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow">
                  {ind.description}
                </p>
                <Link
                  to={`/industries/${ind.slug}`}
                  className="inline-flex items-center font-semibold text-primary hover:underline mt-auto"
                >
                  Explore {ind.shortName} Solutions
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default IndustriesHubPage;
