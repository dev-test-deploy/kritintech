import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO, buildCanonicalUrl } from '@/components/SEO';
import { OptimizedImage } from '@/components/OptimizedImage';
import { findServiceBySlug, servicesData } from '@/data/servicesData';

export function ServicePage() {
  const { slug } = useParams();
  const service = findServiceBySlug(slug);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const canonicalPath = `/services/${service.slug}`;
  const IconComponent = service.Icon;

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${service.title} Services`,
    serviceType: service.title,
    provider: {
      '@type': 'Organization',
      name: 'Kritin Tech',
      url: 'https://kritintech.com',
    },
    description: service.description,
    url: buildCanonicalUrl(canonicalPath),
    areaServed: 'Global',
  };

  const faqSchema =
    Array.isArray(service.faqs) && service.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: service.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.a,
            },
          })),
        }
      : null;

  const relatedServices = servicesData.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <SEO
        title={`${service.title} Services | QA & AI Solutions | Kritin Tech`}
        description={`${service.description} Discover how Kritin Tech’s ${service.title} and ${service.inHouseProduct.name} accelerate enterprise delivery.`}
        path={canonicalPath}
        image={service.image}
        schema={faqSchema ? [serviceSchema, faqSchema] : serviceSchema}
      />

      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <OptimizedImage
            src={service.image}
            alt={`${service.title} enterprise software testing`}
            width={1600}
            height={700}
            priority
            className="w-full h-full object-cover opacity-35"
          />
          <div className="image-overlay-gradient" />
        </div>

        <div className="container relative z-10 mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-20 h-20 bg-primary/20 text-blue-300 rounded-2xl flex items-center justify-center mx-auto mb-6 backdrop-blur-sm border border-primary/30"
          >
            <IconComponent className="w-10 h-10" aria-hidden="true" />
          </motion.div>
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white drop-shadow-lg"
          >
            {service.title}
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-100 leading-relaxed font-medium max-w-3xl mx-auto"
          >
            {service.description}
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            <section className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-slate-100">
              <h2 className="text-2xl md:text-3xl font-bold mb-6 text-slate-900">
                Service Overview &amp; Methodology
              </h2>
              <p className="text-slate-600 leading-relaxed text-lg mb-8">{service.details}</p>
              <OptimizedImage
                src={service.image}
                alt={`${service.title} architecture and verification workflow`}
                width={900}
                height={450}
                className="w-full h-64 md:h-80 object-cover rounded-xl shadow-sm"
              />
            </section>

            <section className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-slate-100">
              <h2 className="text-2xl md:text-3xl font-bold mb-6 text-slate-900">
                Key Capabilities &amp; Deliverables
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {service.features.map((feat) => (
                  <div
                    key={feat}
                    className="flex items-center p-4 bg-slate-50 rounded-xl border border-slate-100"
                  >
                    <CheckCircle className="w-5 h-5 text-primary mr-3 shrink-0" aria-hidden="true" />
                    <span className="font-semibold text-slate-800">{feat}</span>
                  </div>
                ))}
              </div>
            </section>

            {Array.isArray(service.faqs) && service.faqs.length > 0 && (
              <section className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-slate-100">
                <h2 className="text-2xl md:text-3xl font-bold mb-6 text-slate-900">
                  Frequently Asked Questions
                </h2>
                <div className="divide-y divide-slate-200 border-y border-slate-200">
                  {service.faqs.map((faq) => (
                    <details key={faq.q} className="group py-4">
                      <summary className="flex items-center justify-between cursor-pointer list-none font-semibold text-slate-900 hover:text-primary transition-colors">
                        <span>{faq.q}</span>
                        <span className="ml-4 text-slate-400 group-open:rotate-45 transition-transform text-xl leading-none" aria-hidden="true">
                          +
                        </span>
                      </summary>
                      <p className="mt-3 text-slate-600 leading-relaxed">{faq.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* Related Services */}
            <section className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-slate-100">
              <h2 className="text-2xl font-bold mb-6 text-slate-900">Complementary QA &amp; AI Services</h2>
              <div className="grid sm:grid-cols-3 gap-4">
                {relatedServices.map((rel) => (
                  <Link
                    key={rel.slug}
                    to={`/services/${rel.slug}`}
                    className="p-4 rounded-xl border border-slate-200 hover:border-primary/40 hover:bg-blue-50/30 transition-all group"
                  >
                    <h3 className="font-bold text-slate-900 group-hover:text-primary text-base mb-1">
                      {rel.title}
                    </h3>
                    <span className="text-xs font-semibold text-primary inline-flex items-center">
                      Explore <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar: Proprietary Accelerator */}
          <aside className="lg:col-span-1">
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-8 rounded-2xl shadow-xl sticky top-28">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/20 text-blue-300 border border-primary/30 rounded-full text-xs font-semibold tracking-wider uppercase mb-6">
                <Sparkles className="w-3.5 h-3.5" />
                Proprietary Accelerator
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">{service.inHouseProduct.name}</h3>
              <p className="text-slate-300 mb-6 text-sm leading-relaxed">
                {service.inHouseProduct.description}
              </p>
              <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-slate-300">
                Platform Highlights:
              </h4>
              <ul className="space-y-3 mb-8">
                {service.inHouseProduct.features.map((feat) => (
                  <li key={feat} className="flex items-start text-sm text-slate-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 mr-2.5 shrink-0" />
                    {feat}
                  </li>
                ))}
              </ul>

              <div className="space-y-3">
                <Button
                  asChild
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold py-6 h-auto rounded-xl"
                >
                  <Link to={service.ctaLink || '/project-analysis'}>
                    {service.ctaText || 'Start Free Assessment'}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
                {service.inHouseProduct.slug && (
                  <Button
                    asChild
                    variant="outline"
                    className="w-full bg-white/5 text-white border-white/20 hover:bg-white/10 font-semibold py-5 h-auto rounded-xl"
                  >
                    <Link to={`/products/${service.inHouseProduct.slug}`}>
                      Explore {service.inHouseProduct.name}
                    </Link>
                  </Button>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default ServicePage;
