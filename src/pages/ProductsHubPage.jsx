import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO, getSEOConfig } from '@/components/SEO';
import { PageHero } from '@/components/site/PageHero';
import { SectionHeader } from '@/components/site/SectionHeader';
import { CTABand } from '@/components/site/CTABand';
import { Reveal } from '@/components/site/Reveal';
import { ServiceDiagram } from '@/components/site/ArchitectureDiagrams';
import { productsList } from '@/data/productsData';

const SUITE_META = {
  automagiq: {
    solves: 'Flaky selectors & slow regression maintenance',
    runsOn: 'Playwright, Cypress, Appium, REST/GraphQL',
    cta: 'Inspect AutoMagiQ™ specs',
  },
  streamassure: {
    solves: 'Living-room OTT buffering, DRM & ad-break defects',
    runsOn: 'Tizen, webOS, Roku, tvOS, Fire TV, iOS/Android',
    cta: 'Inspect StreamAssure™ specs',
  },
  agentguard: {
    solves: 'Hallucinations, tool errors & LLM policy drift',
    runsOn: 'LangGraph, AutoGen, OpenAI, Claude, Gemini, MCP',
    cta: 'Inspect AgentGuard™ specs',
  },
  perfscale: {
    solves: 'Peak-load outages & hidden scaling bottlenecks',
    runsOn: 'k6, Gatling, AWS, Azure, GCP, Kubernetes',
    cta: 'Inspect PerfScale™ specs',
  },
  qacentral: {
    solves: 'Fragmented test results & unclear release readiness',
    runsOn: 'GitHub Actions, GitLab CI, Jira, Slack, Datadog',
    cta: 'Inspect QACentral™ specs',
  },
};

export function ProductsHubPage() {
  const seo = getSEOConfig('products');

  return (
    <div className="min-h-screen bg-white dark:bg-[#0A0C10]">
      <SEO {...seo} />

      <PageHero
        eyebrow="PROPRIETARY ACCELERATORS"
        title="Five engineering platforms built inside real enterprise engagements."
        description="Included directly in delivery pods so teams start from working infrastructure—or licensed standalone for internal engineering organizations."
        actions={
          <>
            <Button asChild size="lg">
              <Link to="/contact#book">
                Scope a walkthrough
                <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
              </Link>
            </Button>
            <Link
              to="/roi-calculator"
              className="text-sm font-medium text-[#111317] dark:text-white underline underline-offset-4 decoration-slate-400 hover:decoration-[#111317] dark:hover:decoration-white min-h-[44px] inline-flex items-center"
            >
              Model automation ROI
            </Link>
          </>
        }
      />

      {/* Sticky Platform Jump Bar */}
      <nav
        aria-label="Jump to platform"
        className="sticky top-16 md:top-[4.5rem] z-30 bg-white/95 dark:bg-[#0A0C10]/95 backdrop-blur-md border-b border-slate-200 dark:border-white/10"
      >
        <div className="container mx-auto px-6 flex items-center gap-1 overflow-x-auto no-scrollbar py-2.5">
          {productsList.map((product, index) => {
            const [name] = product.title.split('™');
            return (
              <a
                key={product.slug}
                href={`#${product.slug}`}
                className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-[4px] text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-[#111317] dark:hover:text-white hover:bg-[#F6F6F4] dark:hover:bg-white/5 transition-colors"
              >
                <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400 tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>{name}™</span>
              </a>
            );
          })}
          <a
            href="#compare"
            className="shrink-0 ml-auto inline-flex items-center px-3 py-2 min-h-[40px] rounded-[4px] text-xs font-mono uppercase tracking-wider text-blue-700 dark:text-sky-400 hover:bg-[#F6F6F4] dark:hover:bg-white/5"
          >
            Compare all 5 ↓
          </a>
        </div>
      </nav>

      {/* Suite Decision Matrix */}
      <section id="compare" className="py-16 md:py-20 bg-[#F6F6F4] dark:bg-[#11141B] border-b border-slate-200 dark:border-white/10 scroll-mt-40">
        <div className="container mx-auto px-6">
          <SectionHeader
            index="/ 00"
            eyebrow="SUITE OVERVIEW"
            title="Which platform fits your stack"
            description="License any accelerator individually, or run the full suite inside a managed engagement pod."
          />

          <div className="bg-white dark:bg-[#0A0C10] border border-slate-200 dark:border-white/10 rounded-[4px] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[760px]">
                <thead>
                  <tr className="bg-[#F6F6F4] dark:bg-[#11141B] border-b border-slate-200 dark:border-white/10 font-mono text-[11px] uppercase tracking-wider text-slate-600 dark:text-slate-400">
                    <th className="p-4 font-semibold">Platform</th>
                    <th className="p-4 font-semibold">Primary Problem Solved</th>
                    <th className="p-4 font-semibold">Integrations / Targets</th>
                    <th className="p-4 font-semibold text-center">In Delivery Pods</th>
                    <th className="p-4 font-semibold text-right">Standalone</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-white/10 text-sm">
                  {productsList.map((product) => {
                    const meta = SUITE_META[product.slug] || {
                      solves: product.shortDesc,
                      runsOn: 'CI/CD & Cloud',
                    };
                    return (
                      <tr key={product.slug} className="hover:bg-[#FAFAF8] dark:hover:bg-white/[0.02] transition-colors">
                        <td className="p-4 font-semibold text-[#111317] dark:text-white whitespace-nowrap">
                          <a href={`#${product.slug}`} className="hover:text-blue-700 dark:hover:text-sky-400">
                            {product.title}
                          </a>
                        </td>
                        <td className="p-4 text-slate-600 dark:text-slate-300">{meta.solves}</td>
                        <td className="p-4 font-mono text-xs text-slate-500 dark:text-slate-400">{meta.runsOn}</td>
                        <td className="p-4 text-center">
                          <span className="inline-flex items-center gap-1 font-mono text-xs text-emerald-700 dark:text-emerald-400">
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            Included
                          </span>
                        </td>
                        <td className="p-4 text-right font-mono text-xs text-[#111317] dark:text-white tabular-nums whitespace-nowrap">
                          From {product.pricing[0].price}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Structured 12-Col Editorial Dossiers */}
      <section className="py-16 md:py-24 bg-white dark:bg-[#0A0C10]">
        <div className="container mx-auto px-6 divide-y divide-slate-200 dark:divide-white/10">
          {productsList.map((product, index) => {
            const meta = SUITE_META[product.slug] || { cta: `Inspect ${product.title}` };
            return (
              <Reveal key={product.slug} className="py-14 md:py-20 first:pt-0 last:pb-0">
                <article
                  id={product.slug}
                  className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start scroll-mt-40"
                >
                  {/* Left: Bespoke Blueprint Schematic (Consistent Column) */}
                  <div className="lg:col-span-5">
                    <div className="flex items-center justify-between font-mono text-xs text-slate-500 dark:text-slate-400 mb-3">
                      <span>/ {String(index + 1).padStart(2, '0')}  —  {product.badge.toUpperCase()}</span>
                    </div>
                    <ServiceDiagram slug={product.slug} />
                  </div>

                  {/* Right: Technical Specification & Capabilities */}
                  <div className="lg:col-span-7">
                    <div className="flex flex-wrap items-baseline justify-between gap-4 mb-2">
                      <h2 className="text-2xl md:text-3xl font-display font-semibold text-[#111317] dark:text-white mb-0">
                        {product.title}
                      </h2>
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                        In pods · Standalone from {product.pricing[0].price}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-blue-700 dark:text-sky-400 mb-4">
                      {product.tagline}
                    </p>
                    <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-7 max-w-2xl">
                      {product.description}
                    </p>

                    <div className="grid sm:grid-cols-2 border-t border-l border-slate-200 dark:border-white/10 mb-8">
                      {product.features.map((feat) => (
                        <div
                          key={feat.name}
                          className="p-5 border-r border-b border-slate-200 dark:border-white/10 bg-[#F6F6F4]/60 dark:bg-[#11141B]"
                        >
                          <div className="font-semibold text-[#111317] dark:text-white text-sm mb-1">
                            {feat.name}
                          </div>
                          <div className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                            {feat.desc}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-6">
                      <Button asChild>
                        <Link to={`/products/${product.slug}`}>
                          {meta.cta}
                          <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                        </Link>
                      </Button>
                      <Link
                        to="/contact#book"
                        className="text-sm font-medium text-[#111317] dark:text-white underline underline-offset-4 decoration-slate-400 hover:decoration-[#111317] dark:hover:decoration-white min-h-[44px] inline-flex items-center"
                      >
                        Request sandbox access
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <CTABand
        title="Unsure whether to license standalone or embed a delivery pod?"
        description="We walk through your CI/CD stack and model build-vs-buy costs in 30 minutes."
        primaryLabel="Scope a walkthrough"
        primaryTo="/contact#book"
        secondaryLabel="Model automation ROI"
        secondaryTo="/roi-calculator"
      />
    </div>
  );
}

export default ProductsHubPage;
