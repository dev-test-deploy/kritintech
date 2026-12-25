import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Sparkles, Users, Globe, Award, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO, getSEOConfig } from '@/components/SEO';
import { OptimizedImage } from '@/components/OptimizedImage';

export function AboutPage() {
  const seo = getSEOConfig('about');

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <SEO {...seo} />

      <section className="relative bg-brand-wash text-white py-24 md:py-32 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.5] pointer-events-none" aria-hidden="true" />
        <div className="container relative z-10 mx-auto max-w-4xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="eyebrow mb-5 justify-center text-blue-300"
          >
            About Kritin Tech
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6"
          >
            Engineering Confidence in an AI-First World
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="text-xl text-slate-300 leading-relaxed"
          >
            Headquartered in Silicon Valley, Kritin Tech combines proprietary AI testing platforms with world-class Quality Architects to help enterprises ship resilient software and safe autonomous AI systems.
          </motion.p>
        </div>
      </section>

      <div className="container mx-auto px-6 py-20 space-y-20">
        {/* Story & Mission */}
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="eyebrow mb-3">Our Mission</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Moving Quality Engineering from Reactive Bottleneck to Autonomous Accelerator
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-6">
              Traditional software testing was built for slow, monolithic release cycles. As enterprises adopt microservices, multi-device OTT streaming, and non-deterministic Agentic AI workflows, manual QA and brittle scripts can no longer keep pace.
            </p>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              We founded Kritin Tech to unite two critical disciplines: <strong>AI-powered Quality Engineering</strong> (via platforms like AutoMagiQ™, StreamAssure™, and PerfScale™) and <strong>Enterprise Agentic AI Development &amp; Safety</strong> (via AgentGuard™).
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-slate-200">
                <div className="text-3xl font-black text-primary">150+</div>
                <div className="text-xs font-semibold text-slate-600 mt-1">Enterprise Deployments</div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200">
                <div className="text-3xl font-black text-primary">2,000+</div>
                <div className="text-xs font-semibold text-slate-600 mt-1">Real Lab Devices</div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200">
                <div className="text-3xl font-black text-primary">5</div>
                <div className="text-xs font-semibold text-slate-600 mt-1">Proprietary AI Platforms</div>
              </div>
            </div>
          </div>

          <div>
            <OptimizedImage
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c"
              alt="Kritin Tech Quality Engineering and AI architecture team collaborating"
              width={900}
              height={650}
              priority
              className="w-full h-[420px] object-cover rounded-3xl shadow-xl border border-slate-200"
            />
          </div>
        </div>

        {/* Core Values */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="eyebrow mb-3 justify-center">Engineering Principles</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              What Sets Kritin Tech Apart
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Sparkles,
                title: 'Platform-Backed Delivery',
                desc: 'Our engineers don’t start from scratch—every engagement is accelerated by our 5 proprietary AI testing suites.',
              },
              {
                icon: Shield,
                title: 'Deterministic AI Safety',
                desc: 'We pioneer adversarial red-teaming and RAG faithfulness guardrails so enterprises can trust autonomous AI in production.',
              },
              {
                icon: Globe,
                title: 'Real-Hardware Precision',
                desc: 'We validate on physical Smart TVs, consoles, IoT sensors, and mobile handsets—never relying solely on emulators.',
              },
              {
                icon: Award,
                title: 'Outcome-Driven SLAs',
                desc: 'We measure our success by your defect escape rate, CI/CD feedback speed, and net engineering cost savings.',
              },
            ].map((val) => {
              const IconComp = val.icon;
              return (
                <div
                  key={val.title}
                  className="bg-white p-7 rounded-2xl border border-slate-200 shadow-sm"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-5">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{val.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{val.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-brand-wash text-white rounded-3xl p-10 md:p-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Partner With Kritin Tech’s Engineering Team
          </h2>
          <p className="text-slate-300 max-w-2xl mx-auto mb-8 text-lg">
            Connect with our Silicon Valley HQ and global engineering centers to accelerate your roadmap.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="bg-white text-slate-900 hover:bg-slate-100 font-bold rounded-xl px-8 py-6 h-auto">
              <Link to="/contact">
                Contact Our Team <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
            <Button asChild size="lg" className="bg-primary text-white hover:bg-primary/90 font-bold rounded-xl px-8 py-6 h-auto border-0">
              <Link to="/how-we-engage">Explore Engagement Models</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;
