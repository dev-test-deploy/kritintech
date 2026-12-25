import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO, getSEOConfig } from '@/components/SEO';
import { OptimizedImage } from '@/components/OptimizedImage';
import { servicesData } from '@/data/servicesData';

export function ServicesHubPage() {
  const seo = getSEOConfig('services');

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <SEO {...seo} />

      <section className="relative bg-brand-wash text-white py-24 md:py-28 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.5] pointer-events-none" aria-hidden="true" />
        <div
          className="absolute -top-24 right-0 w-[30rem] h-[30rem] rounded-full bg-indigo-600/20 blur-[120px] pointer-events-none"
          aria-hidden="true"
        />
        <div className="container relative z-10 mx-auto text-center max-w-4xl">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="eyebrow mb-5 justify-center text-blue-300"
          >
            Enterprise QA &amp; AI Services
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 text-white"
          >
            Software Testing &amp; Quality Engineering Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="text-xl text-slate-300 mb-8 font-normal leading-relaxed"
          >
            End-to-end Quality Engineering, self-healing test automation, physical OTT &amp; IoT device labs, and Agentic AI validation built for continuous delivery.
          </motion.p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="bg-primary text-white hover:bg-primary/90 rounded-xl px-7">
              <Link to="/project-analysis">
                Get Custom QA Proposal <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="bg-white/10 text-white border-white/20 hover:bg-white/20 rounded-xl px-7"
            >
              <Link to="/services-and-engagement-pricing">View Service Pricing Matrix</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, index) => {
            const IconComponent = service.Icon;
            return (
              <motion.article
                key={service.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: (index % 3) * 0.08 }}
                viewport={{ once: true }}
                className="bg-card text-card-foreground rounded-2xl shadow-premium hover:shadow-premium-lg transition-all duration-300 border border-border flex flex-col h-full overflow-hidden group hover:-translate-y-1"
              >
                <div className="h-48 w-full relative overflow-hidden bg-slate-200">
                  <OptimizedImage
                    src={service.image}
                    alt={`${service.title} — Kritin Tech Quality Engineering`}
                    width={800}
                    height={400}
                    priority={index < 3}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-slate-900/40 transition-colors duration-300 group-hover:bg-slate-900/25" />
                  <div
                    className="absolute top-4 left-4 w-12 h-12 bg-white text-primary rounded-xl flex items-center justify-center shadow-lg z-10"
                    aria-hidden="true"
                  >
                    <IconComponent className="w-6 h-6" />
                  </div>
                </div>

                <div className="p-8 flex flex-col flex-grow">
                  <h2 className="text-2xl font-bold mb-3 text-slate-900 group-hover:text-primary transition-colors">
                    {service.title}
                  </h2>
                  <p className="text-slate-600 mb-5 flex-grow leading-relaxed text-[0.95rem]">
                    {service.shortDesc || service.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {service.features.slice(0, 3).map((feat) => (
                      <span
                        key={feat}
                        className="text-xs font-medium bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md"
                      >
                        {feat}
                      </span>
                    ))}
                  </div>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-primary font-semibold flex items-center mt-auto hover:underline"
                  >
                    View Service Details
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="container mx-auto px-6 pb-20">
        <span className="eyebrow mb-4">Related solutions</span>
        <h2 className="text-3xl font-bold text-slate-900 mb-8">Explore Specialized AI &amp; Engagement Options</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { to: '/agentic-ai-solutions', title: 'Agentic AI Solutions' },
            { to: '/ai-automation', title: 'AI Business Process Automation' },
            { to: '/ai-integration-services', title: 'AI Integration Services' },
            { to: '/how-we-engage', title: 'How We Engage & SLAs' },
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="flex items-center justify-between gap-3 bg-white border border-slate-200 rounded-2xl p-6 font-semibold text-slate-900 hover:border-primary/30 hover:shadow-premium hover:-translate-y-0.5 transition-all duration-300"
            >
              <span>{item.title}</span>
              <ArrowRight className="w-4 h-4 shrink-0 text-primary" />
            </Link>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-6">
        <div className="bg-brand-wash rounded-3xl p-12 md:p-16 text-center text-white shadow-premium-lg relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-[0.4] pointer-events-none" aria-hidden="true" />
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
              Ready to Streamline Your Quality Engineering?
            </h2>
            <p className="text-lg text-slate-300 mb-8">
              Speak with a Kritin Tech Principal Architect to benchmark your current test coverage and build a tailored automation roadmap.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-white text-slate-900 hover:bg-slate-100 border-0 shadow-premium-lg font-bold px-8 py-6 h-auto rounded-xl"
            >
              <Link to="/contact">
                Request QA Consultation
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ServicesHubPage;
