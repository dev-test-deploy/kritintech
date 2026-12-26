import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO, getSEOConfig } from '@/components/SEO';
import { SectionHeader } from '@/components/site/SectionHeader';
import { CTABand } from '@/components/site/CTABand';
import { Reveal } from '@/components/site/Reveal';
import {
  EvalHarnessDiagram,
  ContextPipelineDiagram,
  OntologyGraphDiagram,
} from '@/components/site/ArchitectureDiagrams';
import { useAnalytics } from '@/utils/analytics';
import { productsList } from '@/data/productsData';
import { blogData } from '@/data/blogData';

const HERO_METRICS = [
  { value: '70%', label: 'Typical regression cycle reduction across automation engagements' },
  { value: '2,000+', label: 'Physical mobile, OTT, and IoT test devices operated in our labs' },
  { value: '99.99%', label: 'Production availability sustained across supported platforms' },
  { value: 'ISO 42001', label: 'Controls aligned with NIST AI RMF, OWASP LLM & WCAG 2.2 AA' },
];

const SECTORS = [
  'FinTech & Banking',
  'OTT & Media Streaming',
  'Healthcare & Life Sciences',
  'Enterprise SaaS',
  'IoT & Connected Hardware',
];

const AI_ENGINEERING_PRACTICES = [
  {
    num: '01.1',
    title: 'AI Assurance & Governance',
    summary:
      'Continuous model evaluation, bias and hallucination auditing, OWASP LLM red-teaming, and audit-ready controls mapped to ISO/IEC 42001, NIST AI RMF, and EU AI Act obligations.',
    meta: 'ISO 42001 Aligned  ·  EU AI Act  ·  Red-Teaming',
    cta: 'Inspect assurance controls',
    to: '/services/ai-assurance',
  },
  {
    num: '01.2',
    title: 'Harness Engineering',
    summary:
      'Deterministic evaluation harnesses, isolated tool-call sandboxes, golden datasets, and trajectory replay pipelines that gate every prompt, context, and model change before release.',
    meta: 'Eval Pipelines  ·  Golden Flows  ·  CI/CD Gates',
    cta: 'Explore harness architecture',
    to: '/services/harness-engineering',
  },
  {
    num: '01.3',
    title: 'Context Engineering & RAG',
    summary:
      'Dynamic context-window assembly, hybrid BM25 and dense retrieval, RBAC-trimmed knowledge access, semantic memory, and typed Model Context Protocol (MCP) tool schemas.',
    meta: 'Hybrid RAG  ·  MCP Tooling  ·  RBAC Trimming',
    cta: 'Review RAG & MCP patterns',
    to: '/services/context-engineering',
  },
  {
    num: '01.4',
    title: 'Ontology Creation & Knowledge Graphs',
    summary:
      'Structured domain entities, relationships, taxonomies, and SHACL policy rules modeled in Neo4j or RDF/OWL graphs so agents reason accurately across multi-hop enterprise data.',
    meta: 'RDF / OWL  ·  Neo4j GraphRAG  ·  SHACL Rules',
    cta: 'Examine ontology modeling',
    to: '/services/ontology-engineering',
  },
];

const ARCHITECTURE_TABS = [
  {
    id: 'harness',
    index: '02.1',
    label: 'Eval Harness',
    caption: 'Gate every prompt, model, and tool change with sandboxed replay before production.',
    guideLabel: 'Read the harness architecture guide',
    guideTo: '/blog/harness-engineering-for-ai-agents',
    Diagram: EvalHarnessDiagram,
  },
  {
    id: 'context',
    index: '02.2',
    label: 'Context Pipeline',
    caption: 'Combine hybrid retrieval, RBAC trimming, and typed MCP schemas for accurate grounding.',
    guideLabel: 'Read context vs. prompt engineering',
    guideTo: '/blog/context-engineering-vs-prompt-engineering',
    Diagram: ContextPipelineDiagram,
  },
  {
    id: 'ontology',
    index: '02.3',
    label: 'Ontology Graph',
    caption: 'Encode business entities and SHACL constraints so agents stop guessing across hops.',
    guideLabel: 'Read the ontology modeling guide',
    guideTo: '/blog/ontology-creation-for-agentic-ai',
    Diagram: OntologyGraphDiagram,
  },
];

const QE_TESTING_PRACTICES = [
  {
    num: '03.1',
    title: 'AI & Agentic Testing',
    summary:
      'Trajectory validation, hallucination scoring, and multi-turn adversarial evaluations for production LLM workflows.',
    cta: 'Explore agent testing',
    to: '/services/agentic-ai-testing',
  },
  {
    num: '03.2',
    title: 'Test Automation',
    summary:
      'Self-healing Playwright, Cypress, and Appium pipelines that eliminate flaky selectors across web, mobile, and APIs.',
    cta: 'View automation scope',
    to: '/services/test-automation',
  },
  {
    num: '03.3',
    title: 'OTT, Mobile & Device Labs',
    summary:
      'Physical-hardware validation across 2,000+ Smart TVs, consoles, and phones for VMAF, ABR, DRM, and SSAI quality.',
    cta: 'Inspect device lab',
    to: '/services/ott-testing',
  },
  {
    num: '03.4',
    title: 'Security, Load & WCAG',
    summary:
      'Continuous DevSecOps, distributed chaos and load testing, and WCAG 2.2 AA accessibility conformance audits.',
    cta: 'Review assurance suite',
    to: '/services/ai-security-testing',
  },
];

const ENGAGEMENT_STEPS = [
  {
    step: '04.1  ·  WEEKS 1–2',
    title: 'Audit & Risk Baseline',
    summary:
      'We inspect your AI agents, RAG pipelines, test suites, and compliance boundaries—returning a prioritized technical roadmap and realistic effort estimate.',
  },
  {
    step: '04.2  ·  WEEKS 3–8',
    title: 'Embedded Engineering Pod',
    summary:
      'Principal AI and Quality Engineering leads work directly inside your repositories and CI/CD to ship eval harnesses, ontologies, and automated coverage.',
  },
  {
    step: '04.3  ·  ONGOING',
    title: 'Verification & Handover',
    summary:
      'Operate with SLA-backed release gates and executive quality telemetry, or transfer full repository ownership to your internal teams.',
  },
];

const ACCELERATOR_COPY = {
  automagiq: {
    category: 'Test Automation',
    summary: 'Keeps Playwright, Cypress, and Appium suites green when the UI shifts—cutting post-release selector maintenance.',
  },
  streamassure: {
    category: 'OTT & Streaming',
    summary: 'Automates playback, startup latency, VMAF quality, DRM handshakes, and ad breaks on real Smart TVs and consoles.',
  },
  agentguard: {
    category: 'AI Assurance & Harness',
    summary: 'Replays LLM agents, RAG pipelines, and ontology rules against golden scenarios to catch tool errors and policy drift.',
  },
  perfscale: {
    category: 'Load & Resilience',
    summary: 'Simulates multi-region traffic and injects controlled faults so bottlenecks surface weeks before peak launch events.',
  },
  qacentral: {
    category: 'Quality Telemetry',
    summary: 'Consolidates execution results from every test framework and tracker into one clear release-readiness view.',
  },
};

const ENTERPRISE_OUTCOMES = [
  {
    metric: '60%',
    metricLabel: 'Faster release certification',
    summary:
      'Replaced manual living-room checks with automated validation across Smart TVs, consoles, and mobile—cutting live broadcast rebuffering by 40%.',
    role: 'VP of Quality Engineering · Sports Streaming (NDA)',
    to: '/case-studies/ott-platform-optimization',
  },
  {
    metric: '100%',
    metricLabel: 'PCI-DSS 4.0 pass rate',
    summary:
      'Embedded automated API fuzzing, ledger reconciliation checks, and LLM red-teaming directly into CI/CD with zero critical escapes.',
    role: 'CTO · Enterprise FinTech Platform (NDA)',
    to: '/case-studies/fintech-security-testing',
  },
  {
    metric: '99.99%',
    metricLabel: 'Patient portal uptime',
    summary:
      'Validated HL7/FHIR interoperability, high-concurrency telehealth loads, and WCAG 2.2 AA accessibility across web and mobile.',
    role: 'VP of Digital Health · Healthcare (NDA)',
    to: '/case-studies/healthcare-system-reliability',
  },
];

const FEATURED_GUIDE_SLUGS = [
  'harness-engineering-for-ai-agents',
  'context-engineering-vs-prompt-engineering',
  'ontology-creation-for-agentic-ai',
];

export function HomePage() {
  const seo = getSEOConfig('home');
  const { trackEvent } = useAnalytics();
  const [archTab, setArchTab] = useState('harness');

  const activeArch = ARCHITECTURE_TABS.find((t) => t.id === archTab) || ARCHITECTURE_TABS[0];
  const ActiveDiagram = activeArch.Diagram;

  const featuredGuides = FEATURED_GUIDE_SLUGS.map((slug) =>
    blogData.find((post) => post.slug === slug)
  ).filter(Boolean);

  return (
    <div className="bg-white dark:bg-[#0A0C10] min-h-screen transition-colors duration-200">
      <SEO {...seo} />

      {/* Asymmetric Left-Aligned Manifesto Hero (Palantir + Thoughtworks) */}
      <section className="pt-28 pb-14 md:pt-36 md:pb-20 bg-white dark:bg-[#0A0C10] border-b border-slate-200 dark:border-white/10">
        <div className="container mx-auto px-6">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="font-mono text-xs uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400 mb-6"
          >
            KRITIN TECH  /  AI ENGINEERING &amp; QUALITY ASSURANCE
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.04 }}
            className="hero-display font-display text-[#111317] dark:text-white max-w-5xl mb-10 md:mb-12"
          >
            Engineering reliability for enterprise AI and mission-critical software.
          </motion.h1>

          {/* Thoughtworks 50/50 Split Brief + Contextual Actions */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="grid lg:grid-cols-12 gap-8 items-end"
          >
            <p className="lg:col-span-6 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl mb-0">
              We partner with CTOs and principal engineers to build deterministic evaluation harnesses, ground agents in enterprise ontologies, and automate testing across web, mobile, and living-room devices.
            </p>

            <div className="lg:col-span-6 flex flex-wrap items-center gap-6 lg:justify-end">
              <Button asChild size="lg">
                <Link
                  to="/contact#book"
                  onClick={() => trackEvent('cta_click', 'Hero', 'Scope an engagement')}
                >
                  Scope an engagement
                  <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                </Link>
              </Button>
              <Link
                to="/services"
                onClick={() => trackEvent('cta_click', 'Hero', 'Review our practices')}
                className="text-sm font-medium text-[#111317] dark:text-white underline underline-offset-4 decoration-slate-400 hover:decoration-[#111317] dark:hover:decoration-white transition-colors min-h-[44px] inline-flex items-center"
              >
                Review our practices
              </Link>
            </div>
          </motion.div>

          {/* Hairline Tabular Metrics */}
          <div className="mt-14 pt-9 border-t border-slate-200 dark:border-white/10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {HERO_METRICS.map((item) => (
                <div key={item.value}>
                  <div className="font-display text-2xl sm:text-3xl font-semibold text-[#111317] dark:text-white tracking-tight tabular-nums">
                    {item.value}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200/70 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
              <span>
                NDA-protected engagements:{' '}
                <strong className="font-medium text-[#111317] dark:text-slate-200">
                  {SECTORS.join(' · ')}
                </strong>
              </span>
              <span className="text-slate-500 dark:text-slate-400 shrink-0">
                References shared privately under NDA
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* / 01 — AI Engineering & Assurance (Hairline 2x2 Grid) */}
      <section className="py-20 md:py-28 bg-[#F6F6F4] dark:bg-[#11141B] border-b border-slate-200 dark:border-white/10">
        <div className="container mx-auto px-6">
          <SectionHeader
            index="/ 01"
            eyebrow="AI ENGINEERING & ASSURANCE"
            title="Production foundations for reliable AI"
            description="Deterministic guardrails, hybrid retrieval pipelines, and semantic data models engineered so autonomous systems behave predictably."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-slate-300/80 dark:border-white/10">
            {AI_ENGINEERING_PRACTICES.map((practice) => (
              <Link
                key={practice.to}
                to={practice.to}
                onClick={() => trackEvent('card_click', 'AI Practice', practice.title)}
                className="group bg-white dark:bg-[#0A0C10] hover:bg-[#FAFAF8] dark:hover:bg-[#151923] border-r border-b border-slate-300/80 dark:border-white/10 p-8 md:p-10 transition-colors flex flex-col"
              >
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400 mb-6 tabular-nums">
                  {practice.num}
                </span>
                <h3 className="text-xl md:text-2xl font-display font-semibold text-[#111317] dark:text-white mb-3 group-hover:text-blue-700 dark:group-hover:text-sky-400 transition-colors">
                  {practice.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-8 flex-grow">
                  {practice.summary}
                </p>
                <div className="pt-5 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-4 mt-auto">
                  <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {practice.meta}
                  </span>
                  <span className="inline-flex items-center text-sm font-medium text-[#111317] dark:text-white group-hover:text-blue-700 dark:group-hover:text-sky-400 transition-colors shrink-0">
                    {practice.cta}
                    <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* / 02 — Reference Architectures (Thoughtworks 50/50 Split + Blueprint SVG) */}
      <section className="py-20 md:py-28 bg-white dark:bg-[#0A0C10] border-b border-slate-200 dark:border-white/10">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400 mb-3">
                / 02  —  REFERENCE ARCHITECTURES
              </p>
              <h2 className="section-heading font-display text-[#111317] dark:text-white mb-5">
                How our systems fit together
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
                Two teams can run the same foundation model and get wildly different reliability. The difference lives in the harness, context assembly, and domain ontology around the model.
              </p>

              {/* Hairline Vertical Selector */}
              <div className="border-t border-slate-200 dark:border-white/10 mb-7" role="tablist" aria-label="Reference architectures">
                {ARCHITECTURE_TABS.map((tab) => {
                  const active = archTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setArchTab(tab.id)}
                      className={`relative w-full text-left flex items-baseline justify-between gap-4 py-4 px-3 border-b border-slate-200 dark:border-white/10 transition-colors min-h-[48px] ${
                        active
                          ? 'text-[#111317] dark:text-white bg-[#F6F6F4] dark:bg-white/5'
                          : 'text-slate-500 dark:text-slate-400 hover:text-[#111317] dark:hover:text-white'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="arch-active-bar"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#111317] dark:bg-white"
                          aria-hidden="true"
                        />
                      )}
                      <span className="flex items-baseline gap-3">
                        <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">{tab.index}</span>
                        <span className="text-sm sm:text-base font-semibold">{tab.label}</span>
                      </span>
                      <span className={`font-mono text-[11px] ${active ? 'text-blue-700 dark:text-sky-400' : 'text-transparent'}`}>
                        ACTIVE
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                {activeArch.caption}
              </p>
              <Link
                to={activeArch.guideTo}
                className="inline-flex items-center text-sm font-medium text-[#111317] dark:text-white underline underline-offset-4 decoration-slate-400 hover:decoration-[#111317] dark:hover:decoration-white transition-colors min-h-[44px]"
              >
                {activeArch.guideLabel}
                <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
              </Link>
            </div>

            <Reveal className="lg:col-span-7">
              <ActiveDiagram />
            </Reveal>
          </div>
        </div>
      </section>

      {/* / 03 — Quality Engineering & AI Testing (4-Col Hairline Grid) */}
      <section className="py-20 md:py-28 bg-[#F6F6F4] dark:bg-[#11141B] border-b border-slate-200 dark:border-white/10">
        <div className="container mx-auto px-6">
          <SectionHeader
            index="/ 03"
            eyebrow="QUALITY ENGINEERING & TESTING"
            title="Full-stack verification across software, devices, and agents"
            rightSlot={
              <Link
                to="/services"
                className="inline-flex items-center text-sm font-medium text-[#111317] dark:text-white underline underline-offset-4 decoration-slate-400 hover:decoration-[#111317] dark:hover:decoration-white min-h-[44px]"
              >
                View all 15 capabilities
                <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
              </Link>
            }
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-slate-300/80 dark:border-white/10">
            {QE_TESTING_PRACTICES.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => trackEvent('card_click', 'QE Practice', item.title)}
                className="group bg-white dark:bg-[#0A0C10] hover:bg-[#FAFAF8] dark:hover:bg-[#151923] border-r border-b border-slate-300/80 dark:border-white/10 p-7 transition-colors flex flex-col"
              >
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400 mb-6 tabular-nums">
                  {item.num}
                </span>
                <h3 className="text-lg font-display font-semibold text-[#111317] dark:text-white mb-2.5 group-hover:text-blue-700 dark:group-hover:text-sky-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6 flex-grow">
                  {item.summary}
                </p>
                <span className="inline-flex items-center text-xs font-medium text-[#111317] dark:text-white group-hover:text-blue-700 dark:group-hover:text-sky-400 mt-auto">
                  {item.cta}
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* / 04 — How We Partner */}
      <section className="py-20 md:py-28 bg-white dark:bg-[#0A0C10] border-b border-slate-200 dark:border-white/10">
        <div className="container mx-auto px-6">
          <SectionHeader
            index="/ 04"
            eyebrow="DELIVERY CADENCE"
            title="Senior engineering aligned to your release cycle"
            description="No junior hand-offs or bloated discovery decks. You work directly with principal architects from day one."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {ENGAGEMENT_STEPS.map((phase, i) => (
              <div
                key={phase.step}
                className={`pt-6 border-t ${
                  i === 0
                    ? 'border-[#111317] dark:border-white'
                    : 'border-slate-300 dark:border-white/20'
                }`}
              >
                <p className="font-mono text-xs text-slate-500 dark:text-slate-400 mb-3">
                  {phase.step}
                </p>
                <h3 className="text-xl font-display font-semibold text-[#111317] dark:text-white mb-3">
                  {phase.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                  {phase.summary}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center gap-8">
            <Link
              to="/how-we-engage"
              className="inline-flex items-center text-sm font-medium text-[#111317] dark:text-white underline underline-offset-4 decoration-slate-400 hover:decoration-[#111317] dark:hover:decoration-white min-h-[44px]"
            >
              Review engagement models
            </Link>
            <Link
              to="/pricing"
              className="inline-flex items-center text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-[#111317] dark:hover:text-white min-h-[44px]"
            >
              Inspect pricing &amp; rate card
              <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* / 05 — Proprietary Accelerators (100% Theme-Reactive Index List!) */}
      <section className="py-20 md:py-28 bg-[#F6F6F4] dark:bg-[#11141B] border-b border-slate-200 dark:border-white/10">
        <div className="container mx-auto px-6">
          <SectionHeader
            index="/ 05"
            eyebrow="PROPRIETARY ACCELERATORS"
            title="Start from working infrastructure, not an empty repo"
            description="Five internal platforms forged on enterprise engagements. Included in delivery pods, or licensed standalone."
          />

          <ol className="border-t border-slate-300/80 dark:border-white/10">
            {productsList.map((product, index) => {
              const copy = ACCELERATOR_COPY[product.slug] || {
                category: product.badge,
                summary: product.shortDesc,
              };
              const [name] = product.title.split('™');
              return (
                <li key={product.slug} className="border-b border-slate-300/80 dark:border-white/10">
                  <Link
                    to={`/products/${product.slug}`}
                    onClick={() => trackEvent('card_click', 'Accelerator', product.title)}
                    className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 py-7 items-baseline hover:bg-white dark:hover:bg-white/[0.03] px-3 -mx-3 transition-colors"
                  >
                    <span className="md:col-span-1 font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      05.{index + 1}
                    </span>
                    <div className="md:col-span-3">
                      <span className="font-display text-xl font-semibold text-[#111317] dark:text-white group-hover:text-blue-700 dark:group-hover:text-sky-400 transition-colors">
                        {name}
                        <sup className="text-[0.55em] font-normal text-slate-400 ml-0.5">™</sup>
                      </span>
                      <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-1">
                        {copy.category}
                      </span>
                    </div>
                    <p className="md:col-span-6 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-0">
                      {copy.summary}
                    </p>
                    <span className="md:col-span-2 md:text-right inline-flex md:justify-end items-center text-sm font-medium text-[#111317] dark:text-white group-hover:text-blue-700 dark:group-hover:text-sky-400">
                      Inspect platform
                      <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-sm">
            <span className="text-slate-500 dark:text-slate-400">
              Evaluating build vs. buy for test automation or AI assurance?
            </span>
            <div className="flex flex-wrap items-center gap-6">
              <Link
                to="/products"
                className="font-medium text-[#111317] dark:text-white underline underline-offset-4 decoration-slate-400 hover:decoration-[#111317] dark:hover:decoration-white min-h-[40px] inline-flex items-center"
              >
                Compare licensing options
              </Link>
              <Link
                to="/roi-calculator"
                className="font-medium text-slate-600 dark:text-slate-400 hover:text-[#111317] dark:hover:text-white min-h-[40px] inline-flex items-center"
              >
                Model automation ROI
                <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* / 06 — Selected Client Outcomes */}
      <section id="outcomes" className="py-20 md:py-28 bg-white dark:bg-[#0A0C10] border-b border-slate-200 dark:border-white/10">
        <div className="container mx-auto px-6">
          <SectionHeader
            index="/ 06"
            eyebrow="CLIENT OUTCOMES"
            title="Measured engineering impact under strict confidentiality"
            rightSlot={
              <Link
                to="/case-studies"
                className="inline-flex items-center text-sm font-medium text-[#111317] dark:text-white underline underline-offset-4 decoration-slate-400 hover:decoration-[#111317] dark:hover:decoration-white min-h-[44px]"
              >
                Browse all case studies
                <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
              </Link>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-slate-200 dark:border-white/10">
            {ENTERPRISE_OUTCOMES.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group bg-white dark:bg-[#0A0C10] hover:bg-[#F6F6F4] dark:hover:bg-[#11141B] border-r border-b border-slate-200 dark:border-white/10 p-8 md:p-9 transition-colors flex flex-col"
              >
                <div className="font-display text-4xl md:text-5xl font-semibold text-[#111317] dark:text-white tracking-tight tabular-nums">
                  {item.metric}
                </div>
                <div className="font-mono text-xs uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400 mt-2 mb-6">
                  {item.metricLabel}
                </div>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-8 flex-grow">
                  {item.summary}
                </p>
                <div className="pt-5 border-t border-slate-200 dark:border-white/10 flex items-center justify-between gap-3 mt-auto">
                  <span className="text-xs text-slate-500 dark:text-slate-400">{item.role}</span>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#111317] dark:group-hover:text-white group-hover:translate-x-1 transition-all shrink-0" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* / 07 — Engineering Perspectives */}
      <section className="py-20 md:py-28 bg-[#F6F6F4] dark:bg-[#11141B]">
        <div className="container mx-auto px-6">
          <SectionHeader
            index="/ 07"
            eyebrow="PERSPECTIVES"
            title="Technical writing from our architecture teams"
            rightSlot={
              <Link
                to="/blog"
                className="inline-flex items-center text-sm font-medium text-[#111317] dark:text-white underline underline-offset-4 decoration-slate-400 hover:decoration-[#111317] dark:hover:decoration-white min-h-[44px]"
              >
                All engineering guides
                <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
              </Link>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-slate-300/80 dark:border-white/10">
            {featuredGuides.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group bg-white dark:bg-[#0A0C10] hover:bg-[#FAFAF8] dark:hover:bg-[#151923] border-r border-b border-slate-300/80 dark:border-white/10 p-8 transition-colors flex flex-col"
              >
                <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400 mb-4">
                  {post.category}  ·  {post.readTime}
                </div>
                <h3 className="text-lg font-display font-semibold text-[#111317] dark:text-white leading-snug mb-3 group-hover:text-blue-700 dark:group-hover:text-sky-400 transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6 flex-grow">
                  {post.excerpt}
                </p>
                <span className="inline-flex items-center text-sm font-medium text-[#111317] dark:text-white mt-auto">
                  Read guide
                  <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABand className="py-16 md:py-24 bg-white dark:bg-[#0A0C10] border-t border-slate-200 dark:border-white/10" />
    </div>
  );
}

export default HomePage;
