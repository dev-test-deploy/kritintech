import React from 'react';
import { Link } from 'react-router-dom';
import { Bot, Workflow, ShieldCheck, Database, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO, buildCanonicalUrl } from '@/components/SEO';
import { PageHero } from '@/components/site/PageHero';
import { SectionHeader } from '@/components/site/SectionHeader';
import { CTABand } from '@/components/site/CTABand';
import { EvalHarnessDiagram } from '@/components/site/ArchitectureDiagrams';

const AGENTIC_PILLARS = [
  { icon: Bot, title: 'Custom Autonomous AI Agents', desc: 'Goal-driven agents engineered with LangGraph, AutoGen, and CrewAI that plan tasks, invoke enterprise APIs, and adapt safely.' },
  { icon: Workflow, title: 'Multi-Agent Orchestration', desc: 'Coordinate planner, researcher, and verifier agents with deterministic state machines and human-in-the-loop checkpoints.' },
  { icon: Database, title: 'Context & RAG Grounding', desc: 'Hybrid retrieval over pgvector, Qdrant, and enterprise APIs with RBAC trimming and typed MCP tool contracts.' },
  { icon: ShieldCheck, title: 'AgentGuard™ Safety & Red-Teaming', desc: 'Continuous hallucination benchmarking, tool-call authorization enforcement, and OWASP LLM Top 10 defense.' },
];

export function AgenticAISolutionsPage() {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Agentic AI Solutions & Autonomous Workflow Engineering',
    serviceType: 'Agentic AI Development & Validation',
    provider: { '@type': 'Organization', name: 'Kritin Tech', url: 'https://kritintech.com' },
    description: 'Enterprise AI agent development, stateful multi-agent orchestration, RAG grounding, and AgentGuard™ safety verification.',
    url: buildCanonicalUrl('/agentic-ai-solutions'),
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#0A0C10]">
      <SEO
        title="Agentic AI Solutions & Autonomous Workflow Engineering | Kritin Tech"
        description="Design, deploy, and validate enterprise Agentic AI systems. Kritin Tech builds autonomous multi-agent workflows with built-in AgentGuard™ safety guardrails."
        path="/agentic-ai-solutions"
        schema={serviceSchema}
      />

      <PageHero
        eyebrow="Autonomous Enterprise Intelligence"
        title="Enterprise Agentic AI solutions"
        description="Move beyond static chatbots. We architect, integrate, and verify autonomous AI agents that execute multi-step workflows inside deterministic safety boundaries."
        actions={
          <>
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link to="/contact#book">
                Book an Architecture Session
                <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
              <Link to="/products/agentguard">Explore AgentGuard™</Link>
            </Button>
          </>
        }
      />

      <section className="py-16 md:py-24 bg-alabaster border-b border-slate-200/70 dark:border-white/10">
        <div className="container mx-auto px-6">
          <SectionHeader
            eyebrow="Full-Lifecycle Engineering"
            title="Built for autonomous execution and verified safety"
            description="Unlike agencies shipping fragile prompt wrappers, we pair systems engineering with deterministic eval harnesses."
          />

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {AGENTIC_PILLARS.map((item) => {
              const IconComp = item.icon;
              return (
                <div key={item.title} className="bg-white dark:bg-[#11141B] rounded-[4px] p-8 border border-slate-200/80 dark:border-white/10">
                  <div className="w-11 h-11 rounded-[4px] bg-slate-50 dark:bg-white/10 border border-slate-200/80 dark:border-white/10 text-slate-900 dark:text-white flex items-center justify-center mb-5">
                    <IconComp className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-display font-bold text-slate-950 dark:text-white mb-2.5">{item.title}</h3>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-center bg-white dark:bg-[#11141B] rounded-[4px] border border-slate-200/80 dark:border-white/10 p-8 md:p-10">
            <div className="lg:col-span-5">
              <h2 className="text-2xl font-display font-bold text-slate-950 dark:text-white mb-5">
                Where enterprises deploy our agents
              </h2>
              <ul className="space-y-3.5 text-sm text-slate-700 dark:text-slate-300">
                {[
                  'Tier-2/Tier-3 technical support & incident triage',
                  'Financial underwriting, KYC/AML & claims workflows',
                  'Autonomous regression & exploratory QA swarms',
                  'Supply chain exception & ERP order reconciliation',
                  'HIPAA-aligned healthcare triage copilots',
                ].map((uc) => (
                  <li key={uc} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{uc}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-7">
              <EvalHarnessDiagram />
            </div>
          </div>
        </div>
      </section>

      <CTABand />
    </div>
  );
}

export default AgenticAISolutionsPage;
