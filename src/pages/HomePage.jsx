import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Bot, Code2, Cpu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO, getSEOConfig } from '@/components/SEO';
import { SectionHeader } from '@/components/site/SectionHeader';
import { CTABand } from '@/components/site/CTABand';
import { Reveal } from '@/components/site/Reveal';
import {
  DurableAgentDiagram,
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
  'FinTech',
  'OTT & Media',
  'Healthcare',
  'Enterprise SaaS',
  'IoT & Hardware',
];

const AI_ENGINEERING_PRACTICES = [
  {
    num: '01.1',
    title: 'Scalable & Durable AI Agents',
    summary:
      'Secure, crash-safe multi-step AI agents engineered for complex business processes—with checkpointed state, human-in-the-loop pause/resume, idempotent retries, and zero-trust tool sandboxes.',
    meta: 'Durable Execution  ·  Zero-Trust  ·  High Scale',
    cta: 'Explore durable agents',
    to: '/services/durable-ai-agents',
  },
  {
    num: '01.2',
    title: 'Custom Software & Cloud Development',
    summary:
      'Full-stack web platforms, event-driven cloud microservices, high-throughput APIs, and AI-native products built by senior engineers with automated QA and DevSecOps from sprint one.',
    meta: 'Full-Stack  ·  Cloud APIs  ·  AI-Native Apps',
    cta: 'Review dev practice',
    to: '/services/software-development',
  },
  {
    num: '01.3',
    title: 'AI Assurance & Governance',
    summary:
      'Continuous model evaluation, bias and hallucination auditing, OWASP LLM red-teaming, and audit-ready controls mapped to ISO/IEC 42001, NIST AI RMF, and EU AI Act obligations.',
    meta: 'ISO 42001 Aligned  ·  EU AI Act  ·  Red-Teaming',
    cta: 'Inspect assurance controls',
    to: '/services/ai-assurance',
  },
  {
    num: '01.4',
    title: 'Harness Engineering',
    summary:
      'Deterministic evaluation harnesses, isolated tool-call sandboxes, golden datasets, and trajectory replay pipelines that gate every prompt, context, and model change before release.',
    meta: 'Eval Pipelines  ·  Golden Flows  ·  CI/CD Gates',
    cta: 'Explore harness architecture',
    to: '/services/harness-engineering',
  },
  {
    num: '01.5',
    title: 'Context Engineering & RAG',
    summary:
      'Dynamic context-window assembly, hybrid BM25 and dense retrieval, RBAC-trimmed knowledge access, semantic memory, and typed Model Context Protocol (MCP) tool schemas.',
    meta: 'Hybrid RAG  ·  MCP Tooling  ·  RBAC Trimming',
    cta: 'Review RAG & MCP patterns',
    to: '/services/context-engineering',
  },
  {
    num: '01.6',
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
    id: 'durable',
    index: '02.1',
    label: 'Durable Agents',
    caption: 'Run long-lived, multi-step business workflows with crash-safe checkpoints, RBAC tool sandboxes, and zero lost state.',
    guideLabel: 'Explore scalable & durable AI agents',
    guideTo: '/services/durable-ai-agents',
    Diagram: DurableAgentDiagram,
  },
  {
    id: 'harness',
    index: '02.2',
    label: 'Eval Harness',
    caption: 'Gate every prompt, model, and tool change with sandboxed replay before production.',
    guideLabel: 'Read the harness architecture guide',
    guideTo: '/blog/harness-engineering-for-ai-agents',
    Diagram: EvalHarnessDiagram,
  },
  {
    id: 'context',
    index: '02.3',
    label: 'Context Pipeline',
    caption: 'Combine hybrid retrieval, RBAC trimming, and typed MCP schemas for accurate grounding.',
    guideLabel: 'Read context vs. prompt engineering',
    guideTo: '/blog/context-engineering-vs-prompt-engineering',
    Diagram: ContextPipelineDiagram,
  },
  {
    id: 'ontology',
    index: '02.4',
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

const TRANSFORMATION_PILLARS = [
  {
    num: '01',
    title: 'Assurance-First Architecture',
    summary:
      'Eval harnesses, OWASP LLM red-teaming, and ISO 42001 / NIST AI RMF controls built in from week one—never bolted on after launch.',
  },
  {
    num: '02',
    title: 'Principal Engineers, Day One',
    summary:
      'Senior AI, ontology, and QE architects commit production code directly inside your repositories alongside your internal leads.',
  },
  {
    num: '03',
    title: '5 Accelerators, Zero Lock-In',
    summary:
      'Start from proven platforms to cut delivery cycles by 60%, then keep 100% of the IP, pipelines, and operational runbooks.',
  },
  {
    num: '04',
    title: 'End-to-End Accountability',
    summary:
      'One unified partner from context engineering and ontologies through security red-teaming and 2,000+ real-device release gates.',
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

const ASSURANCE_PILLARS = [
  {
    icon: Bot,
    title: 'Durable AI Agents',
    desc: 'Secure, scalable, crash-safe multi-step agents built for complex enterprise business processes.',
    badge: 'DURABLE · ZERO-TRUST',
    to: '/services/durable-ai-agents',
  },
  {
    icon: Code2,
    title: 'Software Development',
    desc: 'Full-stack web, cloud APIs, microservices, and AI-native platforms engineered for production scale.',
    badge: 'FULL-STACK · CLOUD',
    to: '/services/software-development',
  },
  {
    icon: ShieldCheck,
    title: 'AI Assurance & Security',
    desc: 'Deterministic eval harnesses, OWASP LLM red-teaming, ontologies & ISO 42001 governance.',
    badge: 'ISO 42001 · OWASP LLM',
    to: '/services/ai-assurance',
  },
  {
    icon: Cpu,
    title: 'Quality Engineering',
    desc: 'Self-healing web & mobile automation, 2,000+ physical OTT devices, load & WCAG 2.2 AA.',
    badge: '2,000+ DEVICES · 99.99%',
    to: '/services/test-automation',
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
  const [archTab, setArchTab] = useState('durable');

  const activeArch = ARCHITECTURE_TABS.find((t) => t.id === archTab) || ARCHITECTURE_TABS[0];
  const ActiveDiagram = activeArch.Diagram;

  const featuredGuides = FEATURED_GUIDE_SLUGS.map((slug) =>
    blogData.find((post) => post.slug === slug)
  ).filter(Boolean);

  return (
    <div className="bg-white dark:bg-black min-h-screen transition-colors duration-200">
      <SEO {...seo} />

      {/* Apple Keynote Layout A + Option 1 Hero */}
      <section className="relative overflow-hidden pt-24 pb-14 md:pt-28 md:pb-20 bg-white dark:bg-black border-b border-black/[0.06] dark:border-white/[0.08]">
        {/* Subtle studio radial lighting (zero neon glow) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_75%_55%_at_50%_-8%,rgba(0,113,227,0.08),transparent_70%)] dark:bg-[radial-gradient(ellipse_75%_55%_at_50%_-8%,rgba(41,151,255,0.16),transparent_70%)]"
        />

        <div className="container relative mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F5F5F7] dark:bg-[#161617] border border-black/[0.07] dark:border-white/[0.12] mb-7"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1D1D1F] dark:text-[#F5F5F7]">
                Software Development · Durable AI Agents · Assurance &amp; Security
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.04 }}
              className="font-display font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] text-[clamp(2.5rem,1.7rem+3.5vw,4.75rem)] leading-[1.03] tracking-[-0.04em] mb-6"
            >
              Assurance &amp; Security
              <br />
              <span className="text-[#1D1D1F] dark:text-[#F5F5F7]">for the </span>
              <span className="bg-gradient-to-r from-[#0066CC] to-[#1D1D1F] dark:from-[#6BB5FF] dark:to-[#F5F5F7] bg-clip-text text-transparent">
                Age of AI.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="text-base sm:text-lg md:text-[19px] text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed max-w-2xl mx-auto mb-9"
            >
              We build custom software and secure, scalable, durable AI agents for complex business processes—backed by deterministic evaluation harnesses, adversarial security, and automated QA.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14 }}
              className="flex flex-wrap items-center justify-center gap-5"
            >
              <Button asChild size="lg" className="px-7">
                <Link
                  to="/contact#book"
                  onClick={() => trackEvent('cta_click', 'Hero', 'Scope an Assurance Review')}
                >
                  Scope an Assurance Review
                  <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                </Link>
              </Button>
              <Link
                to="/services/ai-security-testing"
                onClick={() => trackEvent('cta_click', 'Hero', 'Explore AI Security & QA')}
                className="text-sm font-medium text-[#0066CC] dark:text-[#2997FF] hover:underline underline-offset-4 transition-colors min-h-[44px] inline-flex items-center"
              >
                Explore AI Security &amp; QA
                <ArrowRight className="w-3.5 h-3.5 ml-1" aria-hidden="true" />
              </Link>
            </motion.div>
          </div>

          {/* 3-Pillar Assurance & Security Glass Stage */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="max-w-6xl mx-auto mt-10 md:mt-12 rounded-3xl bg-[#F5F5F7]/90 dark:bg-[#111114] border border-black/[0.07] dark:border-white/[0.10] p-4 sm:p-5 shadow-[0_2px_4px_rgba(0,0,0,0.02),0_20px_60px_-24px_rgba(0,0,0,0.12)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-2 pb-4 mb-4 border-b border-black/[0.06] dark:border-white/[0.08]">
              <span className="inline-flex items-center gap-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#6E6E73] dark:text-[#A1A1A6]">
                <span className="w-2 h-2 rounded-full bg-[#0071E3] dark:bg-[#2997FF]" aria-hidden="true" />
                Enterprise Build, Security &amp; Assurance Stack
              </span>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#6E6E73] dark:text-[#A1A1A6]">
                ISO 42001 · NIST AI RMF · OWASP LLM · PCI-DSS 4.0
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {ASSURANCE_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <Link
                    key={pillar.title}
                    to={pillar.to}
                    onClick={() => trackEvent('card_click', 'Hero Pillar', pillar.title)}
                    className="group apple-card apple-card-hover p-6 sm:p-7 flex flex-col"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#0071E3]/[0.08] dark:bg-[#2997FF]/[0.14] text-[#0066CC] dark:text-[#2997FF] flex items-center justify-center mb-5">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h2 className="text-lg font-display font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] mb-2 group-hover:text-[#0066CC] dark:group-hover:text-[#2997FF] transition-colors">
                      {pillar.title}
                    </h2>
                    <p className="text-sm text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed mb-6 flex-grow">
                      {pillar.desc}
                    </p>
                    <div className="pt-4 border-t border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between gap-2 mt-auto">
                      <span className="font-mono text-[10.5px] font-semibold tracking-[0.06em] text-[#6E6E73] dark:text-[#A1A1A6]">
                        {pillar.badge}
                      </span>
                      <ArrowRight
                        className="w-4 h-4 text-[#6E6E73] group-hover:text-[#0066CC] dark:group-hover:text-[#2997FF] group-hover:translate-x-1 transition-all shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                );
              })}
            </div>
          </motion.div>

          {/* Compact Metric & Standards Strip */}
          <div className="max-w-6xl mx-auto mt-10 pt-8 border-t border-black/[0.06] dark:border-white/[0.08]">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {HERO_METRICS.map((item) => (
                <div
                  key={item.value}
                  className="rounded-2xl bg-[#F5F5F7] dark:bg-[#161617] border border-black/[0.05] dark:border-white/[0.08] p-5"
                >
                  <div className="font-display text-2xl sm:text-3xl font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] tracking-tight tabular-nums">
                    {item.value}
                  </div>
                  <p className="text-xs sm:text-sm text-[#6E6E73] dark:text-[#A1A1A6] mt-1 leading-relaxed mb-0">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-col lg:flex-row lg:items-baseline lg:justify-between gap-x-6 gap-y-2 text-xs text-[#6E6E73] dark:text-[#A1A1A6]">
              <span>
                NDA-protected engagements:{' '}
                <strong className="font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">
                  {SECTORS.join(' · ')}
                </strong>
              </span>
              <span className="shrink-0">
                ISO/IEC 42001 · NIST AI RMF · OWASP LLM · PCI-DSS 4.0 · WCAG 2.2 AA
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Development, Durable Agents & AI Assurance (Spaced 3x2 Apple Bento Grid) */}
      <section className="py-20 md:py-28 bg-[#F5F5F7] dark:bg-[#0D0D10] border-b border-black/[0.06] dark:border-white/[0.08]">
        <div className="container mx-auto px-6">
          <SectionHeader
            index="/ 01"
            eyebrow="DEVELOPMENT, DURABLE AGENTS & AI ASSURANCE"
            title="Build and assure production AI at enterprise scale"
            description="From full-stack software and crash-safe durable AI agents to deterministic guardrails, hybrid retrieval, and semantic ontologies."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {AI_ENGINEERING_PRACTICES.map((practice) => (
              <Link
                key={practice.to}
                to={practice.to}
                onClick={() => trackEvent('card_click', 'AI Practice', practice.title)}
                className="group apple-card apple-card-hover p-8 md:p-10 flex flex-col"
              >
                <span className="font-mono text-xs text-[#0066CC] dark:text-[#2997FF] font-semibold mb-5 tabular-nums">
                  {practice.num}
                </span>
                <h3 className="text-xl md:text-2xl font-display font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] mb-3 group-hover:text-[#0066CC] dark:group-hover:text-[#2997FF] transition-colors">
                  {practice.title}
                </h3>
                <p className="text-sm sm:text-base text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed mb-8 flex-grow">
                  {practice.summary}
                </p>
                <div className="pt-5 border-t border-black/[0.06] dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-4 mt-auto">
                  <span className="font-mono text-[11px] text-[#6E6E73] dark:text-[#A1A1A6]">
                    {practice.meta}
                  </span>
                  <span className="inline-flex items-center text-sm font-medium text-[#0066CC] dark:text-[#2997FF] shrink-0">
                    {practice.cta}
                    <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Reference Architectures (Apple Segmented Control + Wide Diagram Stage) */}
      <section className="py-20 md:py-28 bg-white dark:bg-black border-b border-black/[0.06] dark:border-white/[0.08]">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-10 md:mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0066CC] dark:text-[#2997FF] mb-3">
              Reference Architectures
            </p>
            <h2 className="section-heading font-display text-[#1D1D1F] dark:text-[#F5F5F7] mb-4">
              How our systems fit together
            </h2>
            <p className="text-base text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed mb-8">
              Two teams can run the same foundation model and get wildly different reliability. The difference lives in the harness, context assembly, and domain ontology around the model.
            </p>

            {/* Apple Segmented Control */}
            <div
              role="tablist"
              aria-label="Reference architectures"
              className="inline-flex flex-wrap justify-center gap-1 p-1.5 rounded-full bg-[#F5F5F7] dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08]"
            >
              {ARCHITECTURE_TABS.map((tab) => {
                const active = archTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setArchTab(tab.id)}
                    className={`relative px-5 py-2.5 rounded-full text-sm font-medium transition-colors min-h-[40px] ${
                      active
                        ? 'text-[#1D1D1F] dark:text-[#F5F5F7]'
                        : 'text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="arch-active-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-white dark:bg-[#2C2C30] shadow-[0_1px_3px_rgba(0,0,0,0.08),0_1px_2px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.10]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10 whitespace-nowrap">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <Reveal className="max-w-5xl mx-auto">
            <ActiveDiagram />
            <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-1">
              <p className="text-sm text-[#6E6E73] dark:text-[#A1A1A6] mb-0 max-w-xl">
                {activeArch.caption}
              </p>
              <Link
                to={activeArch.guideTo}
                className="inline-flex items-center text-sm font-medium text-[#0066CC] dark:text-[#2997FF] hover:underline underline-offset-4 shrink-0 min-h-[40px]"
              >
                {activeArch.guideLabel}
                <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Quality Engineering & AI Testing (Spaced 4-Col Apple Bento Grid) */}
      <section className="py-20 md:py-28 bg-[#F5F5F7] dark:bg-[#0D0D10] border-b border-black/[0.06] dark:border-white/[0.08]">
        <div className="container mx-auto px-6">
          <SectionHeader
            index="/ 03"
            eyebrow="QUALITY ENGINEERING & TESTING"
            title="Full-stack verification across software, devices, and agents"
            rightSlot={
              <Link
                to="/services"
                className="inline-flex items-center text-sm font-medium text-[#0066CC] dark:text-[#2997FF] hover:underline underline-offset-4 min-h-[44px]"
              >
                View all 17 capabilities
                <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
              </Link>
            }
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {QE_TESTING_PRACTICES.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => trackEvent('card_click', 'QE Practice', item.title)}
                className="group apple-card apple-card-hover p-7 flex flex-col"
              >
                <span className="font-mono text-xs font-semibold text-[#0066CC] dark:text-[#2997FF] mb-5 tabular-nums">
                  {item.num}
                </span>
                <h3 className="text-lg font-display font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] mb-2.5 group-hover:text-[#0066CC] dark:group-hover:text-[#2997FF] transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed mb-6 flex-grow">
                  {item.summary}
                </p>
                <span className="inline-flex items-center text-xs font-medium text-[#0066CC] dark:text-[#2997FF] mt-auto">
                  {item.cta}
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* AI Transformation Partner & Delivery Cadence */}
      <section className="py-20 md:py-28 bg-white dark:bg-black border-b border-black/[0.06] dark:border-white/[0.08]">
        <div className="container mx-auto px-6">
          <SectionHeader
            index="/ 04"
            eyebrow="AI TRANSFORMATION PARTNER"
            title="The right engineering partner for enterprise AI transformation"
            description="Most AI initiatives stall between prototype and regulated production. We own architecture, security hardening, and quality verification—delivering measurable outcomes with zero vendor lock-in."
          />

          {/* Why Enterprises Choose Kritin Tech */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            {TRANSFORMATION_PILLARS.map((item) => (
              <div key={item.num} className="apple-card apple-card-hover p-7 flex flex-col">
                <span className="font-mono text-xs font-semibold text-[#0066CC] dark:text-[#2997FF] mb-4 tabular-nums">
                  {item.num}
                </span>
                <h3 className="text-base sm:text-lg font-display font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed mb-0">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ENGAGEMENT_STEPS.map((phase, i) => (
              <div
                key={phase.step}
                className="rounded-2xl bg-[#F5F5F7] dark:bg-[#161617] border border-black/[0.05] dark:border-white/[0.08] p-8 flex flex-col"
              >
                <div className="flex items-center justify-between gap-4 mb-6">
                  <span className="w-9 h-9 rounded-full bg-white dark:bg-white/10 border border-black/[0.07] dark:border-white/[0.12] flex items-center justify-center font-mono text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#6E6E73] dark:text-[#A1A1A6]">
                    {phase.step.split('·')[1]?.trim() || phase.step}
                  </span>
                </div>
                <h3 className="text-xl font-display font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] mb-3">
                  {phase.title}
                </h3>
                <p className="text-sm sm:text-base text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed mb-0">
                  {phase.summary}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Link
              to="/how-we-engage"
              className="inline-flex items-center text-sm font-medium text-[#0066CC] dark:text-[#2997FF] hover:underline underline-offset-4 min-h-[44px]"
            >
              Review engagement models
              <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
            </Link>
            <Link
              to="/pricing"
              className="inline-flex items-center text-sm font-medium text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7] min-h-[44px]"
            >
              Inspect pricing &amp; rate card
              <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Proprietary Accelerators (Apple Grouped Inset List) */}
      <section className="py-20 md:py-28 bg-[#F5F5F7] dark:bg-[#0D0D10] border-b border-black/[0.06] dark:border-white/[0.08]">
        <div className="container mx-auto px-6">
          <SectionHeader
            index="/ 05"
            eyebrow="PROPRIETARY ACCELERATORS"
            title="Start from working infrastructure, not an empty repo"
            description="Five internal platforms forged on enterprise engagements. Included in delivery pods, or licensed standalone."
          />

          <div className="apple-card overflow-hidden">
            <ol className="divide-y divide-black/[0.06] dark:divide-white/[0.08]">
              {productsList.map((product, index) => {
                const copy = ACCELERATOR_COPY[product.slug] || {
                  category: product.badge,
                  summary: product.shortDesc,
                };
                const [name] = product.title.split('™');
                return (
                  <li key={product.slug}>
                    <Link
                      to={`/products/${product.slug}`}
                      onClick={() => trackEvent('card_click', 'Accelerator', product.title)}
                      className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 px-6 sm:px-8 py-6 sm:py-7 items-center hover:bg-[#F5F5F7]/70 dark:hover:bg-white/[0.03] transition-colors"
                    >
                      <span className="md:col-span-1 font-mono text-xs text-[#6E6E73] dark:text-[#A1A1A6] tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div className="md:col-span-3">
                        <span className="font-display text-lg sm:text-xl font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] group-hover:text-[#0066CC] dark:group-hover:text-[#2997FF] transition-colors">
                          {name}
                          <sup className="text-[0.55em] font-normal text-[#6E6E73] ml-0.5">™</sup>
                        </span>
                        <span className="block font-mono text-[11px] uppercase tracking-wider text-[#6E6E73] dark:text-[#A1A1A6] mt-0.5">
                          {copy.category}
                        </span>
                      </div>
                      <p className="md:col-span-6 text-sm sm:text-base text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed mb-0">
                        {copy.summary}
                      </p>
                      <span className="md:col-span-2 md:text-right inline-flex md:justify-end items-center text-sm font-medium text-[#0066CC] dark:text-[#2997FF]">
                        Inspect
                        <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-sm">
            <span className="text-[#6E6E73] dark:text-[#A1A1A6]">
              Evaluating build vs. buy for test automation or AI assurance?
            </span>
            <div className="flex flex-wrap items-center gap-6">
              <Link
                to="/products"
                className="font-medium text-[#0066CC] dark:text-[#2997FF] hover:underline underline-offset-4 min-h-[40px] inline-flex items-center"
              >
                Compare all 5 platforms
              </Link>
              <Link
                to="/roi-calculator"
                className="font-medium text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7] min-h-[40px] inline-flex items-center"
              >
                Model automation ROI
                <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Client Outcomes (Spaced 3-Col Apple Stat Bento Cards) */}
      <section id="outcomes" className="py-20 md:py-28 bg-white dark:bg-black border-b border-black/[0.06] dark:border-white/[0.08]">
        <div className="container mx-auto px-6">
          <SectionHeader
            index="/ 06"
            eyebrow="CLIENT OUTCOMES"
            title="Measured engineering impact under strict confidentiality"
            rightSlot={
              <Link
                to="/case-studies"
                className="inline-flex items-center text-sm font-medium text-[#0066CC] dark:text-[#2997FF] hover:underline underline-offset-4 min-h-[44px]"
              >
                Browse all case studies
                <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
              </Link>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {ENTERPRISE_OUTCOMES.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group apple-card apple-card-hover p-8 md:p-9 flex flex-col"
              >
                <div className="font-display text-4xl md:text-5xl font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] tracking-tight tabular-nums">
                  {item.metric}
                </div>
                <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0066CC] dark:text-[#2997FF] mt-2 mb-5">
                  {item.metricLabel}
                </div>
                <p className="text-sm sm:text-base text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed mb-8 flex-grow">
                  {item.summary}
                </p>
                <div className="pt-5 border-t border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between gap-3 mt-auto">
                  <span className="text-xs text-[#6E6E73] dark:text-[#A1A1A6]">{item.role}</span>
                  <ArrowRight className="w-4 h-4 text-[#6E6E73] group-hover:text-[#0066CC] dark:group-hover:text-[#2997FF] group-hover:translate-x-1 transition-all shrink-0" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Perspectives (Spaced 3-Col Apple Newsroom Cards) */}
      <section className="py-20 md:py-28 bg-[#F5F5F7] dark:bg-[#0D0D10]">
        <div className="container mx-auto px-6">
          <SectionHeader
            index="/ 07"
            eyebrow="PERSPECTIVES"
            title="Technical writing from our architecture teams"
            rightSlot={
              <Link
                to="/blog"
                className="inline-flex items-center text-sm font-medium text-[#0066CC] dark:text-[#2997FF] hover:underline underline-offset-4 min-h-[44px]"
              >
                All engineering guides
                <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
              </Link>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featuredGuides.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group apple-card apple-card-hover p-8 flex flex-col"
              >
                <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6E6E73] dark:text-[#A1A1A6] mb-4">
                  {post.category}  ·  {post.readTime}
                </div>
                <h3 className="text-lg font-display font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] leading-snug mb-3 group-hover:text-[#0066CC] dark:group-hover:text-[#2997FF] transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed mb-6 flex-grow">
                  {post.excerpt}
                </p>
                <span className="inline-flex items-center text-sm font-medium text-[#0066CC] dark:text-[#2997FF] mt-auto">
                  Read guide
                  <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABand className="py-16 md:py-24 bg-white dark:bg-black" />
    </div>
  );
}

export default HomePage;
