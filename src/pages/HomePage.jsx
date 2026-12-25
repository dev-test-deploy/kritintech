import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Cpu,
  Bot,
  Shield,
  Code2,
  Database,
  Cloud,
  Box,
  GitBranch,
  Terminal,
  Activity,
  CheckSquare,
  Smartphone,
  Globe,
  BarChart3,
  Quote,
  Star,
  Sparkles,
  Tv,
  Gauge,
  Layers,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO, getSEOConfig } from '@/components/SEO';
import { useAnalytics } from '@/utils/analytics';
import { productsList } from '@/data/productsData';

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const CORE_CAPABILITIES = [
  {
    icon: Cpu,
    title: 'AI Integration Services',
    description:
      'Connect LLMs and multimodal AI to your existing enterprise stack. Integrate OpenAI, Claude, Gemini, and Llama with strict security and observability.',
    link: '/ai-integration-services',
  },
  {
    icon: Bot,
    title: 'Agentic AI Solutions',
    description:
      'Autonomous AI agents and stateful multi-agent workflows. Deploy intelligent agents that reason, invoke tools, and automate complex business operations.',
    link: '/agentic-ai-solutions',
  },
  {
    icon: Shield,
    title: 'Testing & Quality Engineering',
    description:
      'Comprehensive QA and AI safety engineering. Ensure zero-defect releases across Web, Mobile, OTT, Cloud, and Agentic AI systems.',
    link: '/services',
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
    category: 'AI agent evaluation',
    summary:
      'Tests LLM agents and RAG pipelines against your own scenarios: wrong tool calls, made-up answers, prompt injection and policy slips.',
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

const TECH_STACK = [
  { name: 'React & Next.js', icon: Code2, category: 'development' },
  { name: 'Node.js', icon: Terminal, category: 'development' },
  { name: 'Python & FastAPI', icon: Code2, category: 'development' },
  { name: 'TypeScript', icon: Code2, category: 'development' },
  { name: 'Java & Spring Boot', icon: Code2, category: 'development' },
  { name: 'LangGraph & AutoGen', icon: Bot, category: 'development' },
  { name: 'OpenAI / Claude / Gemini', icon: Sparkles, category: 'development' },
  { name: 'PostgreSQL & pgvector', icon: Database, category: 'development' },
  { name: 'MongoDB & Redis', icon: Database, category: 'development' },
  { name: 'AWS Cloud Architecture', icon: Cloud, category: 'development' },
  { name: 'Microsoft Azure & AI', icon: Cloud, category: 'development' },
  { name: 'Google Cloud (GCP)', icon: Cloud, category: 'development' },
  { name: 'Docker & Kubernetes', icon: Box, category: 'development' },
  { name: 'GitHub Actions & GitLab CI', icon: GitBranch, category: 'development' },
  { name: 'Playwright', icon: Terminal, category: 'testing' },
  { name: 'Cypress', icon: Terminal, category: 'testing' },
  { name: 'Selenium WebDriver', icon: Terminal, category: 'testing' },
  { name: 'Appium 2.0 (iOS/Android/TV)', icon: Smartphone, category: 'testing' },
  { name: 'k6 & JMeter Load Testing', icon: Activity, category: 'testing' },
  { name: 'Gatling & Locust', icon: Activity, category: 'testing' },
  { name: 'OWASP ZAP & Burp Suite', icon: Shield, category: 'testing' },
  { name: 'Postman & Pact Contracts', icon: Code2, category: 'testing' },
  { name: 'TestNG & JUnit 5', icon: CheckSquare, category: 'testing' },
  { name: 'Robot Framework', icon: Bot, category: 'testing' },
  { name: 'BrowserStack & Real Device Lab', icon: Globe, category: 'testing' },
  { name: 'axe-core & Screen Readers', icon: CheckSquare, category: 'testing' },
  { name: 'SonarQube & Snyk DevSecOps', icon: Shield, category: 'testing' },
  { name: 'Grafana & OpenTelemetry', icon: BarChart3, category: 'testing' },
];

const HOME_TESTIMONIALS = [
  {
    name: 'Sarah Johnson',
    role: 'CTO, FinTech Enterprise Platform',
    content:
      'Kritin Tech transformed our quality engineering pipeline. AutoMagiQ™ and their AI security suites reduced our regression cycle by 60% while achieving 100% PCI-DSS compliance.',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    role: 'VP of Digital Health Product',
    content:
      'Outstanding expertise in performance, HL7/FHIR interoperability, and WCAG 2.1 AA accessibility. Kritin Tech helped us reach 99.99% patient portal uptime.',
    rating: 5,
  },
  {
    name: 'Emily Rodriguez',
    role: 'VP Engineering, Smart IoT Ecosystem',
    content:
      'Validating firmware and companion apps across 2,000+ physical devices cut our field failure rate by 45% and accelerated our hardware launch by 80%.',
    rating: 5,
  },
];

export function HomePage() {
  const seo = getSEOConfig('home');
  const { trackEvent } = useAnalytics();
  const [techTab, setTechTab] = useState('testing');

  const filteredTech = TECH_STACK.filter((item) => item.category === techTab);

  return (
    <div className="bg-background min-h-screen">
      <SEO {...seo} />

      {/* Hero Section */}
      <section className="relative pt-36 pb-28 md:pt-44 md:pb-36 overflow-hidden bg-brand-wash">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.5] pointer-events-none" aria-hidden="true" />
        <div
          className="absolute -top-24 -left-24 w-[34rem] h-[34rem] rounded-full bg-blue-600/20 blur-[120px] pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute top-1/3 right-0 w-[28rem] h-[28rem] rounded-full bg-indigo-600/15 blur-[120px] pointer-events-none"
          aria-hidden="true"
        />
        <div className="absolute top-0 left-0 right-0 h-px accent-line opacity-70 pointer-events-none" aria-hidden="true" />

        <div className="container mx-auto px-6 relative z-10 text-white">
          <div className="max-w-3xl">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="mb-7"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-blue-200 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                Enterprise Quality Engineering &amp; Agentic AI
              </span>
            </motion.div>

            <motion.h1
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-extrabold mb-7 leading-[1.06] text-left text-white"
            >
              Intelligent QA and Agentic AI Solutions
            </motion.h1>

            <motion.p
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="text-lg sm:text-xl md:text-2xl text-slate-300 mb-10 leading-relaxed max-w-2xl font-normal"
            >
              Kritin Tech delivers enterprise QA services, self-healing test automation, OTT &amp; real-device validation, and autonomous AI workflows engineered for mission-critical reliability.
            </motion.p>

            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button
                asChild
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 text-base font-semibold px-8 py-6 h-auto w-full sm:w-auto rounded-xl shadow-premium-lg transition-all duration-300 hover:-translate-y-0.5 border-0"
              >
                <Link
                  to="/project-analysis"
                  onClick={() => trackEvent('cta_click', 'Hero', 'Start Free Assessment')}
                >
                  Start Free QE Assessment
                  <ArrowRight className="w-5 h-5 ml-2" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                className="bg-white/10 text-white border border-white/20 hover:bg-white/15 backdrop-blur-sm transition-all duration-300 text-base font-semibold px-8 py-6 h-auto w-full sm:w-auto rounded-xl"
              >
                <Link
                  to="/services"
                  onClick={() => trackEvent('cta_click', 'Hero', 'Explore QA Solutions')}
                >
                  Explore QA &amp; AI Solutions
                </Link>
              </Button>
            </motion.div>

            {/* Executive Proof Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-14 pt-10 border-t border-white/10">
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white">70%</div>
                <div className="text-xs sm:text-sm text-slate-300 mt-1">Faster Regression Cycles</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-blue-400">2,000+</div>
                <div className="text-xs sm:text-sm text-slate-300 mt-1">Physical Mobile, OTT &amp; IoT Devices</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white">99.2%</div>
                <div className="text-xs sm:text-sm text-slate-300 mt-1">AI Hallucination Detection</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-blue-400">99.99%</div>
                <div className="text-xs sm:text-sm text-slate-300 mt-1">Client Production SLA Uptime</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do Quick Grid */}
      <section className="section-y bg-white border-b border-slate-100">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mb-14">
            <span className="eyebrow mb-4">What we do</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Quality Engineering and Agentic AI Solutions
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Kritin Tech unites deep quality engineering, proprietary AI testing platforms, and custom agentic workflow development under one roof.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                to: '/testing-case-studies',
                title: 'Testing & QA Case Studies',
                desc: 'Verified enterprise outcomes across IoT device labs, 20M+ viewer OTT streaming, FinTech security, and AI agent validation.',
              },
              {
                to: '/agentic-ai-solutions',
                title: 'Agentic AI Solutions',
                desc: 'Autonomous AI agent architecture, multi-agent orchestration, and guardrail validation for complex enterprise workflows.',
              },
              {
                to: '/ai-automation',
                title: 'AI Business Process Automation',
                desc: 'Intelligent end-to-end automation of document processing, operations, and customer workflows with measurable ROI.',
              },
              {
                to: '/ai-integration-services',
                title: 'AI Integration Services',
                desc: 'Securely integrate OpenAI, Anthropic Claude, Google Gemini, and Meta Llama into your existing cloud and ERP systems.',
              },
            ].map((card) => (
              <Link
                key={card.to}
                to={card.to}
                className="group block rounded-2xl border border-slate-200 bg-white p-7 hover:border-primary/30 hover:shadow-premium-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="mb-5 h-9 w-9 rounded-lg accent-line opacity-90 flex items-center justify-center text-white text-sm font-bold shadow-sm">
                  →
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-primary transition-colors">
                  {card.title}
                </h3>
                <p className="text-slate-600 leading-relaxed text-[0.95rem]">{card.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="section-y bg-brand-wash-light border-b border-border/50">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="eyebrow mb-4 justify-center">Core capabilities</span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              Comprehensive QA and Agentic AI Architecture
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              From shift-left test automation to autonomous multi-agent systems, we equip enterprises with resilient digital engineering.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CORE_CAPABILITIES.map((cap, idx) => {
              const IconComponent = cap.icon;
              return (
                <motion.article
                  key={cap.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="service-highlight-card group shadow-premium"
                >
                  <div className="service-icon-wrapper">
                    <IconComponent className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-card-foreground group-hover:text-primary transition-colors">
                    {cap.title}
                  </h3>
                  <p className="text-muted-foreground mb-8 flex-grow leading-relaxed text-[0.95rem]">
                    {cap.description}
                  </p>
                  <Link
                    to={cap.link}
                    onClick={() => trackEvent('card_click', 'Services', cap.title)}
                    className="inline-flex items-center font-semibold text-primary mt-auto hover:underline"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Innovation Engine */}
      <section className="section-y bg-slate-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.4] pointer-events-none" aria-hidden="true" />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="text-center mb-16"
          >
            <motion.span variants={fadeUp} className="eyebrow mb-4 justify-center">
              Innovation engine
            </motion.span>
            <motion.h2 variants={fadeUp} className="text-4xl lg:text-5xl font-bold mb-6 gradient-text">
              Driving Quality Innovation with AI
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed"
            >
              We embed machine learning into every stage of the Quality Engineering lifecycle while pioneering safety frameworks for autonomous AI agents.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="stats-card bg-white shadow-premium"
            >
              <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center mb-6">
                <span className="text-2xl font-bold text-blue-600">AI</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-slate-900">AI-Powered Quality Engineering</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Our AI-powered QE solutions integrate machine learning across test generation, execution, and maintenance. From predictive test impact analysis to self-healing DOM locators, we eliminate regression bottlenecks.
              </p>
              <ul className="space-y-3">
                {[
                  'Generative AI Test Case Authoring from Jira & OpenAPI',
                  'Predictive Defect & Risk-Based Test Selection',
                  'Self-Healing Locators with 99.4% Repair Accuracy',
                  'Automated Root-Cause Flake Classification',
                ].map((item) => (
                  <li key={item} className="flex items-center text-slate-700 font-medium">
                    <span className="w-2 h-2 rounded-full bg-blue-500 mr-3 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="stats-card bg-white shadow-premium"
            >
              <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center mb-6">
                <span className="text-2xl font-bold text-indigo-600">Ag</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-slate-900">Agentic AI Safety &amp; Validation</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                We specialize in testing non-deterministic Agentic AI systems, ensuring their accuracy, tool-use safety, and regulatory compliance through multi-agent adversarial simulation.
              </p>
              <ul className="space-y-3">
                {[
                  'Autonomous Agent Trajectory & Tool-Call Validation',
                  'RAG Groundedness, Faithfulness & Hallucination Scoring',
                  'Adversarial Red-Teaming & Prompt-Injection Defense',
                  'EU AI Act, NIST AI RMF & SOC 2 Governance Audits',
                ].map((item) => (
                  <li key={item} className="flex items-center text-slate-700 font-medium">
                    <span className="w-2 h-2 rounded-full bg-indigo-500 mr-3 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Products: editorial list layout */}
      <section className="section-y bg-white border-t border-slate-100">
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
                      className="group grid grid-cols-[2.5rem_1fr_auto] gap-x-4 md:gap-x-6 py-7 md:py-8 -mx-4 px-4 rounded-lg hover:bg-slate-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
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

      {/* Technologies & Frameworks We Master */}
      <section className="py-24 bg-slate-50 border-y border-slate-100 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-12">
            <span className="eyebrow mb-4 justify-center">Engineering Stack</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-slate-900 leading-tight">
              Technologies &amp; Frameworks We <span className="gradient-text">Master</span>
            </h2>
            <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-10">
              Our engineers integrate seamlessly with your modern cloud, AI/LLM, and test automation toolchains.
            </p>

            <div
              className="flex flex-wrap justify-center gap-2 sm:gap-4 p-1.5 bg-white border border-slate-200 rounded-full max-w-fit mx-auto shadow-sm"
              role="tablist"
              aria-label="Technology Categories"
            >
              <button
                type="button"
                role="tab"
                aria-selected={techTab === 'testing'}
                className={`tech-tab test-tab ${techTab === 'testing' ? 'shadow-sm' : ''}`}
                onClick={() => setTechTab('testing')}
              >
                Testing &amp; QA Automation
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={techTab === 'development'}
                className={`tech-tab dev-tab ${techTab === 'development' ? 'shadow-sm' : ''}`}
                onClick={() => setTechTab('development')}
              >
                AI, Cloud &amp; Development
              </button>
            </div>
          </div>

          <div className="min-h-[320px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={techTab}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-6xl mx-auto"
              >
                {filteredTech.map((tech) => {
                  const IconComp = tech.icon;
                  return (
                    <div
                      key={`${tech.category}-${tech.name}`}
                      className={`tech-card ${techTab === 'development' ? 'dev-card' : 'test-card'}`}
                    >
                      <div className="tech-icon-box">
                        <IconComp className="w-6 h-6" strokeWidth={1.5} aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-800 text-base mb-0">{tech.name}</h3>
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Client Success Stories */}
      <section id="testimonials" className="section-y bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="eyebrow mb-4 justify-center">Client outcomes</span>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-slate-900">
              Client <span className="gradient-text">Success Stories</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Hear from engineering leaders on how Kritin Tech accelerated their release velocity and secured their production deployments.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {HOME_TESTIMONIALS.map((item, idx) => (
              <motion.div
                key={item.name}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                viewport={{ once: true, margin: '-50px' }}
                className="bg-slate-50 rounded-2xl p-9 shadow-premium border border-slate-100 relative group hover:-translate-y-1 hover:bg-white hover:shadow-premium-lg transition-all duration-300 flex flex-col"
              >
                <Quote
                  className="absolute top-8 right-8 w-10 h-10 text-slate-200 group-hover:text-blue-100 transition-colors pointer-events-none"
                  aria-hidden="true"
                />
                <div className="star-rating mb-6 relative z-10" aria-label={`${item.rating} out of 5 stars`}>
                  {[...Array(item.rating)].map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="w-5 h-5 text-amber-400 fill-amber-400"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="text-slate-700 mb-8 leading-relaxed text-lg relative z-10 italic flex-grow">
                  “{item.content}”
                </p>
                <div className="relative z-10 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-lg shrink-0">
                    {item.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">{item.name}</div>
                    <div className="text-slate-500 text-sm font-medium">{item.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/case-studies"
              className="inline-flex items-center font-bold text-primary hover:underline text-lg"
            >
              Read Full Enterprise Case Studies
              <ArrowRight className="w-5 h-5 ml-2" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="section-y bg-brand-wash text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.4] pointer-events-none" aria-hidden="true" />
        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <span className="eyebrow mb-5 justify-center text-blue-300">Get started</span>
            <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 leading-tight tracking-tight text-white">
              Ready to Transform Your QE &amp; AI Pipeline?
            </h2>
            <p className="text-xl md:text-2xl mb-12 text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Get a customized Quality Engineering &amp; Agentic AI roadmap tailored to your architecture, release cadence, and compliance goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
              <Button
                asChild
                size="lg"
                className="bg-white text-slate-900 hover:bg-slate-100 font-semibold text-lg px-8 py-6 h-auto rounded-xl shadow-premium-lg transition-all duration-300 hover:-translate-y-0.5 min-w-[250px]"
              >
                <Link to="/project-analysis">
                  Start Free QE Assessment
                  <ArrowRight className="w-5 h-5 ml-2" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-lg px-8 py-6 h-auto rounded-xl transition-all duration-300 hover:-translate-y-0.5 min-w-[250px] border-0"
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
