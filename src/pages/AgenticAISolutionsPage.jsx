import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Bot,
  Workflow,
  ShieldCheck,
  Database,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Layers,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO, buildCanonicalUrl } from '@/components/SEO';

const AGENTIC_PILLARS = [
  {
    icon: Bot,
    title: 'Custom Autonomous AI Agents',
    desc: 'Goal-driven agents engineered with LangGraph, AutoGen, and CrewAI that plan tasks, invoke enterprise APIs, and adapt to real-time feedback.',
  },
  {
    icon: Workflow,
    title: 'Multi-Agent Workflow Orchestration',
    desc: 'Coordinate specialized planner, researcher, coder, and verifier agents with deterministic state machines and human-in-the-loop checkpoints.',
  },
  {
    icon: Database,
    title: 'Enterprise RAG & Knowledge Grounding',
    desc: 'Connect agents securely to vector databases (pgvector, Pinecone, Weaviate) and SQL/NoSQL data warehouses with sub-second hybrid retrieval.',
  },
  {
    icon: ShieldCheck,
    title: 'AgentGuard™ Safety & Red-Teaming',
    desc: 'Continuous hallucination benchmarking, tool-call authorization enforcement, and OWASP LLM Top-10 prompt-injection protection.',
  },
];

export function AgenticAISolutionsPage() {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Agentic AI Solutions & Autonomous Workflow Engineering',
    serviceType: 'Agentic AI Development & Validation',
    provider: {
      '@type': 'Organization',
      name: 'Kritin Tech',
      url: 'https://kritintech.com',
    },
    description:
      'Enterprise AI agent development, stateful multi-agent orchestration, RAG grounding, and AgentGuard™ safety verification.',
    url: buildCanonicalUrl('/agentic-ai-solutions'),
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <SEO
        title="Agentic AI Solutions & Autonomous Workflow Engineering | Kritin Tech"
        description="Design, deploy, and validate enterprise Agentic AI systems. Kritin Tech builds autonomous multi-agent workflows with built-in AgentGuard™ safety guardrails."
        path="/agentic-ai-solutions"
        schema={serviceSchema}
      />

      {/* Hero */}
      <section className="relative bg-brand-wash text-white py-24 md:py-32 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.5] pointer-events-none" aria-hidden="true" />
        <div className="container relative z-10 mx-auto max-w-4xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="eyebrow mb-5 justify-center text-blue-300"
          >
            Autonomous Enterprise Intelligence
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight"
          >
            Enterprise Agentic AI Solutions
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="text-xl text-slate-300 mb-10 leading-relaxed"
          >
            Move beyond static chatbots. We architect, integrate, and rigorously validate autonomous AI agents that execute multi-step business workflows with deterministic safety boundaries.
          </motion.p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="bg-primary text-white hover:bg-primary/90 font-bold rounded-xl px-8 py-6 h-auto text-base"
            >
              <Link to="/project-analysis">
                Book an Agentic AI Architecture Session
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="bg-white/10 text-white border-white/20 hover:bg-white/20 font-bold rounded-xl px-8 py-6 h-auto text-base"
            >
              <Link to="/products/agentguard">Explore AgentGuard™ Safety Suite</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="container mx-auto px-6 py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="eyebrow mb-3 justify-center">Full-Lifecycle Engineering</span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Built for Autonomous Execution &amp; Verified Safety
          </h2>
          <p className="text-lg text-slate-600">
            Unlike agencies that ship fragile prompt wrappers, Kritin Tech combines senior AI systems engineering with enterprise-grade Quality Engineering.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {AGENTIC_PILLARS.map((item) => {
            const IconComp = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white rounded-3xl p-8 md:p-10 border border-slate-200 shadow-premium hover:shadow-premium-lg transition-all"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                  <IconComp className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Enterprise Use Cases */}
      <section className="bg-white py-20 border-y border-slate-200/70">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <span className="eyebrow mb-3">High-ROI Use Cases</span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                Where Enterprise Teams Deploy Our AI Agents
              </h2>
              <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                Every agentic workflow we build includes role-based permissions, audit logging, and real-time hallucination firewalls.
              </p>
              <ul className="space-y-4">
                {[
                  'Autonomous Tier-2/Tier-3 Technical Support & Incident Triage Agents',
                  'Automated Financial Underwriting, KYC/AML Compliance & Claims Processing',
                  'Self-Healing QA & Autonomous Exploratory Testing Swarms',
                  'Supply Chain Exception Handling & ERP Order Reconciliation Agents',
                  'Clinical Documentation & HIPAA-Compliant Healthcare Triage Copilots',
                ].map((uc) => (
                  <li key={uc} className="flex items-start gap-3 text-slate-800 font-semibold">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-1" />
                    <span>{uc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-10 space-y-6 shadow-xl">
              <div className="flex items-center gap-3 text-blue-400 font-bold text-sm uppercase tracking-wider">
                <Cpu className="w-5 h-5" />
                Reference Agentic Stack
              </div>
              <h3 className="text-2xl font-bold text-white">
                Production-Grade Orchestration &amp; Observability
              </h3>
              <div className="grid sm:grid-cols-2 gap-4 text-sm">
                <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
                  <div className="font-bold text-blue-300 mb-1">Orchestration Frameworks</div>
                  <div className="text-slate-300">LangGraph, AutoGen, CrewAI, Semantic Kernel, Custom State Graphs</div>
                </div>
                <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
                  <div className="font-bold text-blue-300 mb-1">Foundation Models</div>
                  <div className="text-slate-300">OpenAI GPT-4o/o3, Anthropic Claude 3.7, Google Gemini, Llama 3</div>
                </div>
                <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
                  <div className="font-bold text-blue-300 mb-1">Memory &amp; Vector Stores</div>
                  <div className="text-slate-300">PostgreSQL pgvector, Pinecone, Weaviate, Redis Enterprise</div>
                </div>
                <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
                  <div className="font-bold text-blue-300 mb-1">Safety &amp; Evaluation</div>
                  <div className="text-slate-300">Kritin Tech AgentGuard™, OpenTelemetry, RAG Triad Benchmarks</div>
                </div>
              </div>
              <Button asChild className="w-full bg-primary text-white hover:bg-primary/90 font-bold py-6 h-auto rounded-xl">
                <Link to="/contact">
                  Discuss Your Agentic AI Roadmap <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AgenticAISolutionsPage;
