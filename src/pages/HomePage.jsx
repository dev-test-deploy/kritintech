import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ShieldCheck,
  GitBranch,
  Layers,
  Network,
  Cpu,
  Workflow,
  Tv,
  Lock,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO, getSEOConfig } from '@/components/SEO';
import { useAnalytics } from '@/utils/analytics';
import { productsList } from '@/data/productsData';
import { blogData } from '@/data/blogData';

const HERO_METRICS = [
  {
    value: '70%',
    label: 'Faster regression and release certification cycles',
  },
  {
    value: '2,000+',
    label: 'Physical mobile, OTT, and IoT test devices in our labs',
  },
  {
    value: '99.99%',
    label: 'Production SLA uptime across enterprise client platforms',
  },
  {
    value: 'ISO 42001',
    label: 'Aligned with NIST AI RMF, OWASP LLM & WCAG 2.2 AA',
  },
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
    num: '01',
    title: 'AI Assurance & Governance',
    summary:
      'Continuous model evaluation, bias and hallucination auditing, OWASP LLM red-teaming, and audit-ready controls mapped to ISO/IEC 42001, NIST AI RMF, and EU AI Act obligations.',
    tags: ['ISO 42001', 'EU AI Act', 'Red-Teaming'],
    to: '/services/ai-assurance',
    Icon: ShieldCheck,
  },
  {
    num: '02',
    title: 'Harness Engineering',
    summary:
      'Deterministic evaluation harnesses, isolated tool-call sandboxes, golden datasets, and trajectory replay pipelines that gate every prompt, context, and model change before release.',
    tags: ['Eval Pipelines', 'Golden Flows', 'CI/CD Gates'],
    to: '/services/harness-engineering',
    Icon: GitBranch,
  },
  {
    num: '03',
    title: 'Context Engineering & RAG',
    summary:
      'Dynamic context-window assembly, hybrid BM25 and dense retrieval, RBAC-trimmed knowledge access, semantic memory, and clean Model Context Protocol (MCP) tool schemas.',
    tags: ['Hybrid RAG', 'MCP Tooling', 'RBAC Trimming'],
    to: '/services/context-engineering',
    Icon: Layers,
  },
  {
    num: '04',
    title: 'Ontology Creation & Knowledge Graphs',
    summary:
      'Structured domain entities, relationships, taxonomies, and validation rules modeled in Neo4j or RDF/OWL knowledge graphs so agents reason accurately across multi-hop enterprise data.',
    tags: ['RDF / OWL', 'Neo4j GraphRAG', 'SHACL Rules'],
    to: '/services/ontology-engineering',
    Icon: Network,
  },
];

const QE_TESTING_PRACTICES = [
  {
    title: 'AI & Agentic Testing',
    summary:
      'Trajectory validation, hallucination detection, and multi-turn adversarial testing for production LLM workflows.',
    to: '/services/agentic-ai-testing',
    Icon: Cpu,
  },
  {
    title: 'Test Automation',
    summary:
      'Self-healing Playwright, Cypress, and Appium pipelines that eliminate flaky selectors across web, mobile, and APIs.',
    to: '/services/test-automation',
    Icon: Workflow,
  },
  {
    title: 'OTT, Mobile & Device Labs',
    summary:
      'Real-device validation across 2,000+ Smart TVs, consoles, and phones for VMAF, ABR, DRM, and SSAI reliability.',
    to: '/services/ott-testing',
    Icon: Tv,
  },
  {
    title: 'Security, Load & WCAG',
    summary:
      'Continuous DevSecOps, distributed load and chaos engineering, and WCAG 2.2 AA accessibility compliance.',
    to: '/services/ai-security-testing',
    Icon: Lock,
  },
];

const ENGAGEMENT_STEPS = [
  {
    step: '01 • Weeks 1–2',
    title: 'Architecture & Risk Audit',
    summary:
      'We baseline your AI agents, RAG pipelines, test suites, and compliance posture—delivering a prioritized roadmap, risk matrix, and ROI forecast.',
    active: true,
  },
  {
    step: '02 • Weeks 3–8',
    title: 'Embedded Engineering Pod',
    summary:
      'Senior AI and Quality Engineering architects embed directly inside your repositories and CI/CD to ship eval harnesses, ontologies, and automated coverage.',
    active: false,
  },
  {
    step: '03 • Ongoing',
    title: 'Continuous Verification & Handover',
    summary:
      'Operate with SLA-backed release gates and executive quality telemetry, or transition smoothly to your internal engineering organization with full documentation.',
    active: false,
  },
];

const ACCELERATOR_COPY = {
  automagiq: {
    category: 'Self-Healing Test Automation',
    summary:
      'Keeps Playwright, Cypress, and Appium suites green as your UI evolves—cutting post-release maintenance across web, mobile, and API layers.',
  },
  streamassure: {
    category: 'OTT & Streaming Quality',
    summary:
      'Automates playback, startup time, VMAF perceptual video quality, DRM, and ad-break validation on real Smart TVs, consoles, and mobile devices.',
  },
  agentguard: {
    category: 'AI Assurance & Eval Harness',
    summary:
      'Replays LLM agents, RAG pipelines, and ontology rules against curated golden scenarios to catch tool errors, hallucinations, and policy slips.',
  },
  perfscale: {
    category: 'Cloud Load & Chaos Engineering',
    summary:
      'Simulates multi-region production traffic and injects controlled faults so bottlenecks surface weeks before peak launch events.',
  },
  qacentral: {
    category: 'Unified Quality Intelligence',
    summary:
      'Brings telemetry from every test framework, pipeline, and defect tracker into one calm executive view of release readiness.',
  },
};

const ENTERPRISE_OUTCOMES = [
  {
    metric: '60%',
    metricLabel: 'Faster release certification',
    summary:
      'Replaced manual living-room checks with automated validation across Smart TVs, consoles, and mobile—cutting live broadcast rebuffering by 40% for 20M+ concurrent viewers.',
    role: 'VP of Quality Engineering • Tier-1 Sports Streaming',
    to: '/case-studies/ott-platform-optimization',
  },
  {
    metric: '100%',
    metricLabel: 'PCI-DSS 4.0 compliance pass',
    summary:
      'Embedded automated API fuzzing, ledger reconciliation checks, and LLM red-teaming directly into CI/CD with zero critical production security escapes.',
    role: 'CTO • Enterprise FinTech Platform',
    to: '/case-studies/fintech-security-testing',
  },
  {
    metric: '99.99%',
    metricLabel: 'Patient portal uptime',
    summary:
      'Validated HL7/FHIR interoperability, high-concurrency telehealth loads, and WCAG 2.2 AA accessibility across web and mobile patient workflows.',
    role: 'VP of Digital Health Product • Healthcare Platform',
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

  const featuredGuides = FEATURED_GUIDE_SLUGS.map((slug) =>
    blogData.find((post) => post.slug === slug)
  ).filter(Boolean);

  return (
    <div className="bg-white min-h-screen">
      <SEO {...seo} />

      {/* Section 1: Luminous, Spacious Editorial Hero */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-20 overflow-hidden hero-canvas-light">
        <div
          className="absolute inset-0 hero-grid-hairline pointer-events-none"
          aria-hidden="true"
        />

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/90 px-4 py-1.5 text-xs font-medium text-slate-600 shadow-soft mb-7"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" />
              <span className="sm:hidden">AI Engineering &amp; Quality Assurance</span>
              <span className="hidden sm:inline">Enterprise AI Engineering &amp; Quality Assurance Partner</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="hero-display font-display font-extrabold text-slate-950 mb-6"
            >
              We engineer AI systems enterprises can trust in production.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="text-base sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed mb-9 font-normal"
            >
              Kritin Tech partners with product and engineering leaders to deliver AI Assurance, Harness &amp; Context Engineering, Ontology Creation, and full-stack AI Testing—so your software and agents ship safely at scale.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-3.5"
            >
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto bg-slate-950 text-white hover:bg-slate-800 font-semibold px-7 py-3.5 min-h-[3.125rem] h-auto rounded-full shadow-soft border-0 text-sm sm:text-base transition-all"
              >
                <Link
                  to="/project-analysis"
                  onClick={() => trackEvent('cta_click', 'Hero', 'Book a Consultation')}
                >
                  Book a Consultation
                  <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full sm:w-auto bg-white text-slate-900 border-slate-200 hover:border-slate-300 hover:bg-slate-50 font-semibold px-7 py-3.5 min-h-[3.125rem] h-auto rounded-full text-sm sm:text-base transition-all"
              >
                <Link
                  to="/services"
                  onClick={() => trackEvent('cta_click', 'Hero', 'Explore Our Services')}
                >
                  Explore Our Services
                </Link>
              </Button>
            </motion.div>
          </div>

          {/* Hairline Proof Metrics & Industry Context */}
          <div className="max-w-5xl mx-auto mt-12 md:mt-16 pt-9 border-t border-slate-200/80">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8 text-left">
              {HERO_METRICS.map((item) => (
                <div key={item.value}>
                  <div className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight tabular-nums">
                    {item.value}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1.5 leading-relaxed">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-slate-500">
              <span className="text-slate-400">Trusted by engineering leaders across</span>
              {SECTORS.map((sector, idx) => (
                <React.Fragment key={sector}>
                  {idx > 0 && (
                    <span className="hidden sm:inline text-slate-300" aria-hidden="true">
                      •
                    </span>
                  )}
                  <span className="text-slate-600">{sector}</span>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Flagship Practice — AI Engineering & Assurance (2x2 Editorial Grid) */}
      <section className="py-24 md:py-32 bg-alabaster border-y border-slate-200/70">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600 mb-3">
                AI Engineering &amp; Assurance
              </p>
              <h2 className="section-heading font-display font-bold text-slate-950 mb-0">
                Production foundations for reliable enterprise AI
              </h2>
            </div>
            <p className="text-slate-600 max-w-md leading-relaxed lg:text-right">
              We design and build the deterministic guardrails, retrieval pipelines, and semantic models behind trustworthy AI agents.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {AI_ENGINEERING_PRACTICES.map((practice) => {
              const Icon = practice.Icon;
              return (
                <Link
                  key={practice.to}
                  to={practice.to}
                  onClick={() => trackEvent('card_click', 'AI Practice', practice.title)}
                  className="group bg-white rounded-3xl p-8 md:p-10 border border-slate-200/80 hover:border-slate-300 hover:shadow-elevated transition-all duration-300 flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div
                      className="w-11 h-11 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-center text-slate-900 group-hover:bg-slate-950 group-hover:text-white group-hover:border-slate-950 transition-colors duration-300"
                      aria-hidden="true"
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs text-slate-400 tabular-nums">
                      {practice.num}
                    </span>
                  </div>

                  <h3 className="text-xl md:text-2xl font-display font-bold text-slate-950 mt-6 mb-3">
                    {practice.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed mb-7 flex-grow">
                    {practice.summary}
                  </p>

                  <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4 mt-auto">
                    <div className="flex flex-wrap gap-2">
                      {practice.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-medium text-slate-600 bg-slate-100/80 px-2.5 py-1 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center text-sm font-semibold text-slate-900 group-hover:text-blue-600 transition-colors shrink-0">
                      Explore
                      <ArrowRight
                        className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: Practice — Quality Engineering & AI Testing */}
      <section className="py-24 md:py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600 mb-3">
                Quality Engineering &amp; AI Testing
              </p>
              <h2 className="section-heading font-display font-bold text-slate-950 mb-0">
                Full-stack verification across software, devices, and agents
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center text-sm font-semibold text-slate-900 hover:text-blue-600 transition-colors shrink-0"
            >
              View all 15 services
              <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {QE_TESTING_PRACTICES.map((item) => {
              const Icon = item.Icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => trackEvent('card_click', 'QE Practice', item.title)}
                  className="group rounded-2xl border border-slate-200/80 bg-[#FAFAF9] hover:bg-white p-7 hover:border-slate-300 hover:shadow-elevated transition-all duration-300 flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                >
                  <div
                    className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center text-slate-800 mb-6 group-hover:bg-slate-950 group-hover:text-white group-hover:border-slate-950 transition-colors"
                    aria-hidden="true"
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-display font-bold text-slate-950 mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6 flex-grow">
                    {item.summary}
                  </p>
                  <span className="inline-flex items-center text-sm font-semibold text-slate-900 group-hover:text-blue-600 transition-colors mt-auto">
                    Learn more
                    <ArrowRight
                      className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-1 transition-transform"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4: How We Partner With Your Team */}
      <section className="py-24 md:py-28 bg-alabaster border-y border-slate-200/70">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600 mb-3">
              How We Partner
            </p>
            <h2 className="section-heading font-display font-bold text-slate-950 mb-4">
              Senior delivery built around your release cadence
            </h2>
            <p className="text-slate-600 leading-relaxed">
              No hand-offs to junior teams or bloated discovery decks. You work directly with principal AI and Quality Engineering architects from day one.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {ENGAGEMENT_STEPS.map((phase) => (
              <div
                key={phase.step}
                className={`pt-6 border-t-2 ${
                  phase.active ? 'border-slate-950' : 'border-slate-300'
                }`}
              >
                <p className="font-mono text-xs text-slate-500 mb-3">{phase.step}</p>
                <h3 className="text-xl font-display font-bold text-slate-950 mb-3">
                  {phase.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">{phase.summary}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-slate-200/80 flex flex-wrap items-center gap-6">
            <Link
              to="/how-we-engage"
              className="inline-flex items-center text-sm font-semibold text-slate-950 hover:text-blue-600 transition-colors"
            >
              How We Engage
              <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
            </Link>
            <Link
              to="/pricing"
              className="inline-flex items-center text-sm font-medium text-slate-600 hover:text-slate-950 transition-colors"
            >
              View Engagement Models &amp; Pricing
              <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 5: Proprietary Accelerators (One Intentional Obsidian Band) */}
      <section className="py-24 md:py-32 bg-obsidian text-white relative overflow-hidden">
        <div
          className="absolute -top-32 left-1/4 w-[38rem] h-[28rem] rounded-full bg-blue-600/10 blur-[140px] pointer-events-none"
          aria-hidden="true"
        />

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-300 mb-3">
              Engineering Accelerators
            </p>
            <h2 className="section-heading font-display font-bold text-white mb-4">
              Start from working infrastructure, not a blank repository
            </h2>
            <p className="text-slate-400 leading-relaxed text-base sm:text-lg">
              Built in-house to solve recurring enterprise bottlenecks, our five proprietary platforms are brought directly into client engagements—or licensed standalone by your engineering teams.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
            {productsList.map((product, index) => {
              const copy = ACCELERATOR_COPY[product.slug] || {
                category: product.badge,
                summary: product.shortDesc,
              };
              const [name] = product.title.split('™');
              const spanClass = index < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
              return (
                <Link
                  key={product.slug}
                  to={`/products/${product.slug}`}
                  onClick={() => trackEvent('card_click', 'Accelerator', product.title)}
                  className={`${spanClass} group rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] hover:border-white/20 p-7 md:p-8 transition-all duration-300 flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400`}
                >
                  <span className="text-xs font-medium text-sky-300 mb-4">{copy.category}</span>
                  <h3 className="text-xl font-display font-bold text-white mb-3">
                    {name}
                    <sup className="text-[0.55em] font-medium text-slate-400 ml-0.5">™</sup>
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed mb-6 flex-grow max-w-xl">
                    {copy.summary}
                  </p>
                  <span className="inline-flex items-center text-sm font-semibold text-white/90 group-hover:text-sky-300 transition-colors mt-auto">
                    Explore platform
                    <ArrowRight
                      className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="mt-10 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm">
            <p className="text-slate-400">
              Evaluating build vs. buy for test automation and AI assurance?
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <Link
                to="/products"
                className="inline-flex items-center font-semibold text-white hover:text-sky-300 transition-colors"
              >
                View all platforms &amp; licensing
                <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
              </Link>
              <Link
                to="/roi-calculator"
                className="inline-flex items-center font-medium text-slate-300 hover:text-white transition-colors"
              >
                Open ROI Calculator
                <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Selected Client Outcomes */}
      <section id="outcomes" className="py-24 md:py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600 mb-3">
                Client Outcomes
              </p>
              <h2 className="section-heading font-display font-bold text-slate-950 mb-0">
                Measured engineering impact across regulated industries
              </h2>
            </div>
            <Link
              to="/case-studies"
              className="inline-flex items-center text-sm font-semibold text-slate-900 hover:text-blue-600 transition-colors shrink-0"
            >
              View all case studies
              <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {ENTERPRISE_OUTCOMES.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group rounded-3xl border border-slate-200/80 bg-[#FAFAF9] hover:bg-white p-8 hover:border-slate-300 hover:shadow-elevated transition-all duration-300 flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
              >
                <div className="font-display text-4xl md:text-5xl font-extrabold text-slate-950 tracking-tight tabular-nums">
                  {item.metric}
                </div>
                <div className="text-sm font-semibold text-blue-600 mt-1.5 mb-6">
                  {item.metricLabel}
                </div>
                <p className="text-slate-600 leading-relaxed mb-8 flex-grow">{item.summary}</p>
                <div className="pt-5 border-t border-slate-200/70 flex items-center justify-between gap-3 mt-auto">
                  <span className="text-xs font-medium text-slate-500 leading-snug">
                    {item.role}
                  </span>
                  <ArrowRight
                    className="w-4 h-4 text-slate-400 group-hover:text-slate-950 group-hover:translate-x-1 transition-all shrink-0"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Engineering Perspectives (Featured Technical Guides) */}
      <section className="py-24 md:py-28 bg-alabaster border-t border-slate-200/70">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600 mb-3">
                Engineering Perspectives
              </p>
              <h2 className="section-heading font-display font-bold text-slate-950 mb-0">
                Deep dives on reliable AI systems
              </h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center text-sm font-semibold text-slate-900 hover:text-blue-600 transition-colors shrink-0"
            >
              All engineering guides
              <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {featuredGuides.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group bg-white rounded-2xl border border-slate-200/80 p-7 hover:border-slate-300 hover:shadow-elevated transition-all duration-300 flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
              >
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-4">
                  <span className="text-blue-600 font-semibold">{post.category}</span>
                  <span aria-hidden="true">•</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="text-lg font-display font-bold text-slate-950 leading-snug mb-3 group-hover:text-blue-600 transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6 flex-grow">
                  {post.excerpt}
                </p>
                <span className="inline-flex items-center text-sm font-semibold text-slate-900 group-hover:text-blue-600 transition-colors mt-auto">
                  Read guide
                  <ArrowRight
                    className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Refined Inset Closing Consultation CTA */}
      <section className="py-20 md:py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="rounded-[2rem] bg-obsidian text-white px-8 py-14 md:px-16 md:py-20 text-center relative overflow-hidden border border-white/10">
            <div
              className="absolute -top-24 left-1/2 -translate-x-1/2 w-[36rem] h-[18rem] rounded-full bg-blue-600/15 blur-[120px] pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative z-10 max-w-2xl mx-auto">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-300 mb-4">
                Start a Conversation
              </p>
              <h2 className="section-heading font-display font-bold text-white mb-5">
                Ready to ship AI and software you can prove works?
              </h2>
              <p className="text-base sm:text-lg text-slate-400 leading-relaxed mb-10">
                Schedule a complimentary architecture review covering AI Assurance, Harness &amp; Context Engineering, Ontology Creation, and Quality Engineering tailored to your stack.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <Button
                  asChild
                  size="lg"
                  className="w-full sm:w-auto bg-white text-slate-950 hover:bg-slate-100 font-semibold px-7 py-3.5 min-h-[3.125rem] h-auto rounded-full border-0 text-sm sm:text-base transition-all"
                >
                  <Link to="/project-analysis">
                    Book a Free Consultation
                    <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto bg-transparent text-white border-white/20 hover:bg-white/10 hover:text-white font-semibold px-7 py-3.5 min-h-[3.125rem] h-auto rounded-full text-sm sm:text-base transition-all"
                >
                  <Link to="/contact">Talk to an Architect</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
