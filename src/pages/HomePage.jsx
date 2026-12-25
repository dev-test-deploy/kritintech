import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO, getSEOConfig } from '@/components/SEO';
import { useAnalytics } from '@/utils/analytics';
import { productsList } from '@/data/productsData';

const HARNESS_SCENARIOS = {
  fintech: {
    label: 'FinTech Agent',
    pipeline: 'agentguard-ci • fintech-ledger',
    duration: '14.2s',
    summary: '4/4 release gates passed',
    checks: [
      { name: 'Harness Trajectory Replay', detail: '142/142 golden flows', status: 'PASS' },
      { name: 'Ontology Policy Check', detail: 'SHACL + PCI-DSS 4.0', status: 'PASS' },
      { name: 'Context Groundedness', detail: 'Faithfulness 99.4%', status: 'PASS' },
      { name: 'Adversarial Red-Team', detail: '0 prompt-injection leaks', status: 'PASS' },
    ],
    footer: 'Baseline diff: +3.1% accuracy • -18% token cost',
  },
  rag: {
    label: 'Enterprise RAG',
    pipeline: 'agentguard-ci • policy-rag',
    duration: '9.8s',
    summary: '4/4 release gates passed',
    checks: [
      { name: 'Hybrid Retrieval Recall@10', detail: 'BM25 + Dense 96.8%', status: 'PASS' },
      { name: 'Context RBAC Trimming', detail: '0 cross-tenant leaks', status: 'PASS' },
      { name: 'Knowledge Graph Grounding', detail: 'Neo4j multi-hop 98.1%', status: 'PASS' },
      { name: 'Citation Verification', detail: '218/220 exact spans', status: 'PASS' },
    ],
    footer: 'Baseline diff: -42% hallucination rate • 410ms p95',
  },
  ott: {
    label: 'OTT Streaming',
    pipeline: 'streamassure • living-room',
    duration: '38.6s',
    summary: '4/4 release gates passed',
    checks: [
      { name: 'Smart TV & Console Matrix', detail: 'Tizen, webOS, Roku, tvOS', status: 'PASS' },
      { name: 'Perceptual Quality (VMAF)', detail: 'Score 94.2 / 100', status: 'PASS' },
      { name: 'ABR & DRM Handshake', detail: 'Widevine + FairPlay', status: 'PASS' },
      { name: 'SSAI Ad-Insertion Continuity', detail: '0 frame drops on switch', status: 'PASS' },
    ],
    footer: 'Baseline diff: -40% rebuffering • 60% faster cert',
  },
};

const CORE_PRACTICES = [
  {
    title: 'AI Assurance & Governance',
    tag: 'ISO 42001 • EU AI Act',
    summary:
      'Continuous model evaluation, bias and hallucination auditing, OWASP LLM red-teaming, and audit-ready controls mapped to ISO/IEC 42001, NIST AI RMF, and EU AI Act requirements.',
    to: '/services/ai-assurance',
  },
  {
    title: 'Harness Engineering',
    tag: 'Eval pipelines • CI/CD',
    summary:
      'Deterministic evaluation harnesses, isolated tool-call sandboxes, golden datasets, and trajectory replay pipelines that gate every prompt, context, and model upgrade before production.',
    to: '/services/harness-engineering',
  },
  {
    title: 'Context Engineering & RAG',
    tag: 'Hybrid RAG • MCP',
    summary:
      'Dynamic context window assembly, BM25 + dense hybrid retrieval, RBAC-trimmed knowledge access, semantic memory, and clean Model Context Protocol (MCP) tool schemas.',
    to: '/services/context-engineering',
  },
  {
    title: 'Ontology Creation & Knowledge Graphs',
    tag: 'RDF / OWL • GraphRAG',
    summary:
      'Model domain entities, relationships, taxonomies, and business rules into Neo4j or RDF/OWL knowledge graphs so AI agents perform accurate multi-hop reasoning without guessing.',
    to: '/services/ontology-engineering',
  },
  {
    title: 'AI Testing & Enterprise Quality Engineering',
    tag: 'Playwright • OTT • Security',
    summary:
      'Self-healing Web, Mobile, and API automation, 2,000+ real-device OTT streaming labs, distributed load testing, WCAG 2.2 accessibility audits, and continuous DevSecOps verification.',
    to: '/services',
  },
];

// Plain-language summaries for the homepage product list. Kept separate from
// productsData so product detail pages keep their full marketing copy.
const PRODUCT_COPY = {
  automagiq: {
    category: 'Test automation',
    summary:
      'Keeps your Playwright, Cypress and Appium suites running when the UI changes, so your team stops spending the day after every release fixing broken selectors.',
  },
  streamassure: {
    category: 'OTT & streaming',
    summary:
      'Runs playback checks on real Smart TVs, consoles and phones — start-up time, buffering, DRM and ad breaks — before your viewers notice the problem.',
  },
  agentguard: {
    category: 'AI assurance & harness',
    summary:
      'Tests LLM agents, RAG pipelines, and ontology rules against your own golden scenarios: wrong tool calls, hallucinations, prompt injection and policy slips.',
  },
  perfscale: {
    category: 'Load & resilience',
    summary:
      'Generates realistic traffic from several regions and breaks things on purpose, so you find out where the system gives way before launch day does.',
  },
  qacentral: {
    category: 'QA reporting',
    summary:
      'Pulls results from every test framework and tracker into one view, with a straight answer to the question everyone asks on release day: are we ready?',
  },
};

const STACK_LAYERS = [
  {
    layer: '01',
    title: 'AI Assurance & Harness',
    description: 'Deterministic evaluation, red-teaming, and governance controls.',
    items: [
      'AgentGuard™',
      'DeepEval & Promptfoo',
      'RAGAS Benchmarking',
      'OWASP LLM Top 10',
      'ISO 42001 & NIST AI RMF',
      'OpenTelemetry Traces',
    ],
  },
  {
    layer: '02',
    title: 'Context & Ontology',
    description: 'Semantic grounding, retrieval precision, and knowledge graphs.',
    items: [
      'LangGraph & AutoGen',
      'Model Context Protocol (MCP)',
      'Neo4j & RDF / OWL / SHACL',
      'pgvector & Qdrant',
      'Hybrid BM25 + Reranking',
      'OpenAI • Claude • Gemini',
    ],
  },
  {
    layer: '03',
    title: 'AI Testing & Automation',
    description: 'Full-stack regression, living-room OTT, and load engineering.',
    items: [
      'Playwright & Cypress',
      'AutoMagiQ™ Self-Healing',
      'Appium 2.0 (iOS / Android / TV)',
      'StreamAssure™ VMAF Suite',
      'k6, Gatling & PerfScale™',
      'axe-core WCAG 2.2 AA',
    ],
  },
  {
    layer: '04',
    title: 'Cloud & Delivery',
    description: 'Zero-touch CI/CD pipelines and enterprise security telemetry.',
    items: [
      'AWS • Azure • GCP',
      'Docker & Kubernetes',
      'GitHub Actions & GitLab CI',
      'Terraform & IaC',
      'Datadog & Grafana',
      'Snyk & OWASP ZAP',
    ],
  },
];

const ENTERPRISE_OUTCOMES = [
  {
    metric: '60%',
    metricLabel: 'faster release certification',
    role: 'VP of Quality Engineering • Tier-1 Sports Streaming Platform',
    summary:
      'Replaced manual living-room checks with StreamAssure™ across Smart TVs, consoles, and mobile—cutting live broadcast rebuffering by 40% for 20M+ concurrent viewers.',
    to: '/case-studies/ott-platform-optimization',
  },
  {
    metric: '100%',
    metricLabel: 'PCI-DSS 4.0 compliance pass',
    role: 'CTO • Enterprise FinTech Platform',
    summary:
      'Embedded automated API fuzzing, ledger reconciliation checks, and AgentGuard™ LLM red-teaming directly into CI/CD with zero critical production security escapes.',
    to: '/case-studies/fintech-security-testing',
  },
  {
    metric: '99.99%',
    metricLabel: 'patient portal uptime',
    role: 'VP of Digital Health Product • Healthcare Platform',
    summary:
      'Validated HL7/FHIR interoperability, high-concurrency telehealth loads, and WCAG 2.2 AA accessibility across web and mobile patient workflows.',
    to: '/case-studies/healthcare-system-reliability',
  },
];

export function HomePage() {
  const seo = getSEOConfig('home');
  const { trackEvent } = useAnalytics();
  const [scenarioKey, setScenarioKey] = useState('fintech');

  const activeScenario = HARNESS_SCENARIOS[scenarioKey];

  return (
    <div className="bg-background min-h-screen">
      <SEO {...seo} />

      {/* 2-Column Hero with Live AI Assurance & Eval Harness Telemetry Panel */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-brand-wash">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.45] pointer-events-none" aria-hidden="true" />
        <div
          className="absolute -top-24 -left-24 w-[34rem] h-[34rem] rounded-full bg-blue-600/20 blur-[120px] pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute top-1/4 right-0 w-[28rem] h-[28rem] rounded-full bg-emerald-500/10 blur-[120px] pointer-events-none"
          aria-hidden="true"
        />
        <div className="absolute top-0 left-0 right-0 h-px accent-line opacity-70 pointer-events-none" aria-hidden="true" />

        <div className="container mx-auto px-6 relative z-10 text-white">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-7">
              <motion.p
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.45 }}
                className="inline-flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-sky-300 mb-6"
              >
                <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                <span>AI Assurance</span>
                <span className="text-slate-500">•</span>
                <span>Harness &amp; Context Engineering</span>
                <span className="text-slate-500">•</span>
                <span>AI Testing</span>
              </motion.p>

              <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.06 }}
                className="text-4xl sm:text-5xl xl:text-[3.75rem] font-extrabold mb-6 leading-[1.06] tracking-[-0.03em] text-left text-white"
              >
                AI Assurance, Testing &amp; Agentic Engineering for Production
              </motion.h1>

              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.14 }}
                className="text-lg sm:text-xl text-slate-300 mb-9 leading-relaxed max-w-2xl font-normal"
              >
                Kritin Tech builds deterministic <strong className="text-white font-semibold">Harness Engineering</strong> pipelines, high-signal <strong className="text-white font-semibold">Context Engineering</strong>, enterprise <strong className="text-white font-semibold">Ontology Creation</strong>, and zero-defect <strong className="text-white font-semibold">AI Testing</strong> so your software and agents ship safely at scale.
              </motion.p>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.2 }}
                className="flex flex-wrap items-center gap-4"
              >
                <Button
                  asChild
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-7 py-6 h-auto rounded-xl shadow-premium-lg border-0"
                >
                  <Link
                    to="/project-analysis"
                    onClick={() => trackEvent('cta_click', 'Hero', 'Start Free QE & AI Audit')}
                  >
                    Start Free QE &amp; AI Audit
                    <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="bg-white/5 text-white border-white/20 hover:bg-white/10 hover:text-white font-semibold px-7 py-6 h-auto rounded-xl"
                >
                  <Link
                    to="/services"
                    onClick={() => trackEvent('cta_click', 'Hero', 'Explore Practices')}
                  >
                    Explore Practices
                  </Link>
                </Button>
              </motion.div>
            </div>

            {/* Right Interactive Telemetry Panel */}
            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="lg:col-span-5"
            >
              <div className="rounded-2xl border border-white/15 bg-slate-950/75 backdrop-blur-xl shadow-2xl overflow-hidden">
                <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-white/[0.03]">
                  <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                    <span>{activeScenario.pipeline}</span>
                  </div>
                  <span className="text-[11px] font-mono text-emerald-300 bg-emerald-500/10 border border-emerald-400/25 px-2.5 py-0.5 rounded-full">
                    {activeScenario.duration}
                  </span>
                </div>

                {/* Scenario Switcher Tabs */}
                <div
                  className="flex gap-1.5 px-5 pt-4 pb-2"
                  role="tablist"
                  aria-label="Evaluation harness scenarios"
                >
                  {Object.entries(HARNESS_SCENARIOS).map(([key, item]) => {
                    const active = scenarioKey === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setScenarioKey(key)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                          active
                            ? 'bg-blue-500/20 text-sky-200 border border-blue-400/40'
                            : 'text-slate-400 hover:text-white border border-transparent hover:bg-white/5'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={scenarioKey}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="p-5 pt-2"
                  >
                    <div className="divide-y divide-white/10">
                      {activeScenario.checks.map((row) => (
                        <div key={row.name} className="flex items-center justify-between gap-3 py-3">
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-white truncate">{row.name}</p>
                            <p className="text-xs text-slate-400 mt-0.5 font-mono truncate">{row.detail}</p>
                          </div>
                          <span className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-emerald-300 bg-emerald-500/10 border border-emerald-400/25 px-2 py-0.5 rounded shrink-0">
                            <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                            {row.status}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-3 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-400">
                      <span className="text-emerald-300">{activeScenario.summary}</span>
                      <span>{activeScenario.footer}</span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </div>

          {/* Executive Proof Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-10 border-t border-white/10">
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums">70%</div>
              <div className="text-xs sm:text-sm text-slate-300 mt-1">Faster Regression Cycles</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-sky-400 tabular-nums">2,000+</div>
              <div className="text-xs sm:text-sm text-slate-300 mt-1">Physical Mobile, OTT &amp; IoT Devices</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400 tabular-nums">99.2%</div>
              <div className="text-xs sm:text-sm text-slate-300 mt-1">Groundedness &amp; Eval Detection</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums">99.99%</div>
              <div className="text-xs sm:text-sm text-slate-300 mt-1">Client Production SLA Uptime</div>
            </div>
          </div>
        </div>
      </section>

      {/* Consolidated Editorial Practices Section */}
      <section className="section-y bg-white border-b border-slate-100">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-4 lg:sticky lg:top-28 self-start">
              <p className="text-sm font-semibold text-primary mb-3">Core practices</p>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight mb-5">
                From eval harnesses to ontology-grounded agents
              </h2>
              <p className="text-slate-600 leading-relaxed mb-7">
                Shipping reliable AI takes more than a prompt and a demo. We engineer the assurance controls, harnesses, context pipelines, ontologies, and QA automation underneath your product.
              </p>
              <Link
                to="/services"
                className="inline-flex items-center text-sm font-semibold text-slate-900 underline underline-offset-4 decoration-slate-300 hover:decoration-slate-900"
              >
                Browse all 15 services
                <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
              </Link>
            </div>

            <ol className="lg:col-span-8 border-t border-slate-200">
              {CORE_PRACTICES.map((practice, index) => (
                <li key={practice.to} className="border-b border-slate-200">
                  <Link
                    to={practice.to}
                    onClick={() => trackEvent('card_click', 'Practices', practice.title)}
                    className="group grid grid-cols-[2.5rem_1fr_auto] gap-x-4 md:gap-x-6 py-7 md:py-8 -mx-4 px-4 rounded-lg hover:bg-slate-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <span className="text-sm tabular-nums text-slate-400 pt-1.5">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-2">
                        <h3 className="text-xl md:text-2xl font-bold text-slate-900 group-hover:text-primary transition-colors mb-0">
                          {practice.title}
                        </h3>
                        <span className="text-xs font-medium text-slate-500">{practice.tag}</span>
                      </div>
                      <p className="text-slate-600 leading-relaxed max-w-2xl">{practice.summary}</p>
                    </div>
                    <ArrowRight
                      className="w-5 h-5 mt-2 text-slate-300 group-hover:text-slate-900 group-hover:translate-x-1 transition-all"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Products: editorial list layout */}
      <section className="section-y bg-slate-50 border-b border-slate-100">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-4 lg:sticky lg:top-28 self-start">
              <p className="text-sm font-semibold text-primary mb-3">Our products</p>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight mb-5">
                Tools we built after solving the same problems one too many times
              </h2>
              <p className="text-slate-600 leading-relaxed mb-8">
                Each of these started as internal tooling on client projects. We now license them on their own, or
                bring them into an engagement so your team starts from working code instead of a blank repo.
              </p>
              <div className="border-l-2 border-slate-900 pl-5">
                <p className="text-slate-900 font-semibold mb-1">Not sure it pays off?</p>
                <p className="text-sm text-slate-600 mb-3">
                  Plug in your team size and release cadence and see the numbers for yourself.
                </p>
                <Link
                  to="/roi-calculator"
                  className="inline-flex items-center text-sm font-semibold text-slate-900 underline underline-offset-4 decoration-slate-300 hover:decoration-slate-900"
                >
                  Open the ROI calculator
                  <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <ol className="lg:col-span-8 border-t border-slate-200">
              {productsList.map((product, index) => {
                const copy = PRODUCT_COPY[product.slug] || {
                  category: product.badge,
                  summary: product.shortDesc,
                };
                const [name] = product.title.split('™');
                return (
                  <li key={product.slug} className="border-b border-slate-200">
                    <Link
                      to={`/products/${product.slug}`}
                      className="group grid grid-cols-[2.5rem_1fr_auto] gap-x-4 md:gap-x-6 py-7 md:py-8 -mx-4 px-4 rounded-lg hover:bg-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <span className="text-sm tabular-nums text-slate-400 pt-1.5">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-2">
                          <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-0">
                            {name}
                            <sup className="text-[0.55em] font-medium text-slate-400 ml-0.5">™</sup>
                          </h3>
                          <span className="text-sm text-slate-500">{copy.category}</span>
                        </div>
                        <p className="text-slate-600 leading-relaxed max-w-xl">{copy.summary}</p>
                        <p className="text-sm text-slate-500 mt-3">
                          From <span className="font-semibold text-slate-800">{product.pricing[0].price}</span>
                        </p>
                      </div>
                      <ArrowRight
                        className="w-5 h-5 mt-2 text-slate-300 group-hover:text-slate-900 group-hover:translate-x-1 transition-all"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* 4-Layer Architecture & Stack Matrix */}
      <section className="py-24 bg-white border-b border-slate-100">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mb-14">
            <p className="text-sm font-semibold text-primary mb-3">Architecture &amp; stack</p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight mb-4">
              Built on the stack your engineers already run
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Framework-agnostic harnesses, semantic graph layers, and battle-tested automation tooling that plug directly into your CI/CD pipelines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-slate-200 rounded-2xl overflow-hidden">
            {STACK_LAYERS.map((col) => (
              <div
                key={col.title}
                className="p-7 border-r border-b border-slate-200 bg-white flex flex-col"
              >
                <span className="text-xs font-mono text-slate-400 mb-3">{col.layer}</span>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{col.title}</h3>
                <p className="text-sm text-slate-600 mb-6 leading-relaxed">{col.description}</p>
                <ul className="space-y-2 mt-auto">
                  {col.items.map((item) => (
                    <li
                      key={item}
                      className="text-sm font-medium text-slate-800 py-1.5 border-t border-slate-100 first:border-t-0"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Enterprise Outcomes */}
      <section id="outcomes" className="section-y bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-primary mb-3">Client outcomes</p>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight mb-0">
                Measured engineering impact across regulated industries
              </h2>
            </div>
            <Link
              to="/case-studies"
              className="inline-flex items-center text-sm font-semibold text-slate-900 underline underline-offset-4 decoration-slate-300 hover:decoration-slate-900 shrink-0"
            >
              View all case studies
              <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {ENTERPRISE_OUTCOMES.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group bg-white rounded-2xl p-8 border border-slate-200 hover:border-primary/30 hover:shadow-premium-lg transition-all duration-300 flex flex-col"
              >
                <div className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight tabular-nums">
                  {item.metric}
                </div>
                <div className="text-sm font-semibold text-primary mt-1 mb-6">{item.metricLabel}</div>
                <p className="text-slate-600 leading-relaxed mb-8 flex-grow">{item.summary}</p>
                <div className="pt-5 border-t border-slate-100 flex items-center justify-between gap-3 mt-auto">
                  <span className="text-xs font-medium text-slate-500 leading-snug">{item.role}</span>
                  <ArrowRight
                    className="w-4 h-4 text-slate-400 group-hover:text-primary group-hover:translate-x-1 transition-all shrink-0"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="section-y bg-brand-wash text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.4] pointer-events-none" aria-hidden="true" />
        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="max-w-3xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-300 mb-4">
              Get started
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight tracking-tight text-white">
              Ready to ship AI and software you can prove works?
            </h2>
            <p className="text-lg md:text-xl mb-10 text-slate-300 leading-relaxed">
              Book a free architecture review covering AI Assurance, Harness &amp; Context Engineering, Ontology Creation, and Quality Engineering tailored to your stack.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                asChild
                size="lg"
                className="bg-white text-slate-900 hover:bg-slate-100 font-semibold text-base px-8 py-6 h-auto rounded-xl shadow-premium-lg min-w-[240px]"
              >
                <Link to="/project-analysis">
                  Start Free QE &amp; AI Audit
                  <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-base px-8 py-6 h-auto rounded-xl min-w-[240px] border-0"
              >
                <Link to="/contact">Talk to an Architect</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
