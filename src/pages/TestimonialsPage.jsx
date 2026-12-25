import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Quote, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO } from '@/components/SEO';
import { OptimizedImage } from '@/components/OptimizedImage';

const TESTIMONIALS_LIST = [
  {
    name: 'John Smith',
    role: 'VP of Quality Engineering, Global Sports Network',
    industry: 'OTT & Media',
    metric: '60% Faster Living-Room QA',
    quote:
      'StreamAssure™ reduced our Smart TV and console certification cycle by 60%. We now stream live championship broadcasts to over 20 million concurrent viewers with zero buffering incidents.',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a',
  },
  {
    name: 'Sarah Johnson',
    role: 'Chief Technology Officer, Enterprise FinTech Platform',
    industry: 'FinTech',
    metric: '100% PCI-DSS 4.0 Compliance',
    quote:
      'Kritin Tech’s AI security and API fuzzing suites uncovered subtle authorization edge cases that manual pen-tests missed. We passed our PCI-DSS 4.0 and SOC 2 audits with zero findings.',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2',
  },
  {
    name: 'Michael Chen',
    role: 'VP of Digital Health Product, Major Healthcare Provider',
    industry: 'Healthcare',
    metric: '99.99% Portal Uptime',
    quote:
      'Kritin Tech modernized our national telehealth QA pipeline—helping us achieve 99.99% system availability, full WCAG 2.1 AA accessibility certification, and a 70% drop in production defects.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e',
  },
  {
    name: 'Emily Rodriguez',
    role: 'VP of Hardware & Firmware Engineering, Smart IoT Co.',
    industry: 'IoT & Devices',
    metric: '2,000+ Devices Verified',
    quote:
      'Testing OTA firmware updates and BLE companion apps across 2,000+ physical device permutations seemed impossible until we partnered with Kritin Tech’s DeviceMatrix™ hardware lab.',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956',
  },
  {
    name: 'David Park',
    role: 'Enterprise QA Director, Fortune 500 Technology Leader',
    industry: 'Enterprise SaaS',
    metric: '80% Less Script Maintenance',
    quote:
      'Migrating our brittle Selenium suites to AutoMagiQ™ self-healing automation cut our regression execution time by 70% and eliminated 80% of our locator maintenance overhead.',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7',
  },
  {
    name: 'Lisa Wang',
    role: 'Founder & Chief AI Officer, Enterprise AI SaaS',
    industry: 'Agentic AI',
    metric: '99.2% Hallucination Detection',
    quote:
      'AgentGuard™ gave our engineering and risk teams the empirical safety benchmarks required to deploy autonomous customer-operations AI agents into production with confidence.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb',
  },
];

export function TestimonialsPage() {
  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <SEO
        title="Client Testimonials & Enterprise QA Reviews | Kritin Tech"
        description="Read verified reviews from CTOs, VPs of Engineering, and QA Directors who partner with Kritin Tech for AI test automation, OTT streaming QA, and Agentic AI validation."
        path="/testimonials"
      />

      <section className="bg-brand-wash text-white py-24 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <span className="eyebrow mb-4 justify-center text-blue-300">Verified Client Voices</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6">
            Trusted by Global Engineering Leaders
          </h1>
          <p className="text-xl text-slate-300 leading-relaxed">
            Discover why high-growth startups and Fortune 500 enterprises rely on Kritin Tech for mission-critical Quality Engineering and Agentic AI safety.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS_LIST.map((item, idx) => (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (idx % 3) * 0.08 }}
              className="testimonial-card-premium flex flex-col justify-between relative"
            >
              <Quote
                className="absolute top-6 right-6 w-10 h-10 text-slate-100 pointer-events-none"
                aria-hidden="true"
              />
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <div className="star-rating" aria-label="5 out of 5 stars">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 text-amber-400 fill-amber-400"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold bg-green-50 text-green-700 border border-green-200 px-2.5 py-1 rounded-full">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {item.metric}
                  </span>
                </div>

                <p className="text-slate-700 italic leading-relaxed mb-8">“{item.quote}”</p>
              </div>

              <div className="flex items-center gap-4 pt-5 border-t border-slate-100">
                <OptimizedImage
                  src={item.avatar}
                  alt={item.name}
                  width={120}
                  height={120}
                  className="w-12 h-12 rounded-full object-cover shrink-0 border border-slate-200"
                />
                <div>
                  <h2 className="text-base font-bold text-slate-900 mb-0">{item.name}</h2>
                  <p className="text-xs text-slate-500 font-medium">{item.role}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-16 bg-brand-wash text-white rounded-3xl p-10 md:p-14 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Become Our Next Success Story?
          </h2>
          <p className="text-slate-300 max-w-2xl mx-auto mb-8">
            Start with a complimentary Quality Engineering &amp; AI Readiness Assessment tailored to your stack.
          </p>
          <Button asChild size="lg" className="bg-white text-slate-900 hover:bg-slate-100 font-bold rounded-xl px-8 py-6 h-auto">
            <Link to="/project-analysis">
              Start Free QE Assessment <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

export default TestimonialsPage;
