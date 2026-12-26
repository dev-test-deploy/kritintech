import React from 'react';
import { Link } from 'react-router-dom';
import { Cpu, Cloud, Database, Lock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO, buildCanonicalUrl } from '@/components/SEO';
import { PageHero } from '@/components/site/PageHero';
import { CTABand } from '@/components/site/CTABand';
import { ContextPipelineDiagram } from '@/components/site/ArchitectureDiagrams';

export function AIIntegrationServicesPage() {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Enterprise AI Integration Services',
    serviceType: 'AI & LLM Systems Integration',
    provider: { '@type': 'Organization', name: 'Kritin Tech', url: 'https://kritintech.com' },
    description: 'Connect OpenAI, Anthropic Claude, Google Gemini, and Llama securely into your existing enterprise SaaS, ERP, CRM, and cloud infrastructure.',
    url: buildCanonicalUrl('/ai-integration-services'),
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#0A0C10]">
      <SEO
        title="Enterprise AI Integration Services | Kritin Tech"
        description="Integrate LLMs, vector search, MCP tooling, and AI copilots into your software stack with enterprise security, low latency, and QA validation."
        path="/ai-integration-services"
        schema={serviceSchema}
      />

      <PageHero
        eyebrow="Systems Integration"
        title="Enterprise AI integration services"
        description="Connect foundation models, hybrid retrieval, and MCP tool contracts safely to your production databases, APIs, and legacy platforms."
        actions={
          <Button asChild size="lg">
            <Link to="/contact#book">
              Request Integration Review
              <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
            </Link>
          </Button>
        }
      />

      <section className="py-16 md:py-24 bg-alabaster border-b border-slate-200/70 dark:border-white/10">
        <div className="container mx-auto px-6 space-y-10">
          <div className="bg-white dark:bg-[#11141B] rounded-[4px] border border-slate-200/80 dark:border-white/10 p-6 sm:p-10">
            <ContextPipelineDiagram />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: Cpu, title: 'Multi-Model LLM Gateway', desc: 'Unified routing across OpenAI, Claude, Gemini, Bedrock, and Azure OpenAI with fallbacks, caching, and budget guardrails.' },
              { icon: Database, title: 'Hybrid RAG & Vector Pipelines', desc: 'Ingestion, chunking, embedding, and hybrid search connected to pgvector, Qdrant, Snowflake, and SharePoint.' },
              { icon: Cloud, title: 'CRM, ERP & MCP Connectors', desc: 'Typed Model Context Protocol (MCP) tools linking Salesforce, ServiceNow, Jira, SAP, and internal REST/GraphQL APIs.' },
              { icon: Lock, title: 'PII Redaction & Governance', desc: 'Zero-data-retention routes, automated PII masking, RBAC filtering, and continuous AgentGuard™ verification.' },
            ].map((card) => {
              const IconComp = card.icon;
              return (
                <div key={card.title} className="bg-white dark:bg-[#11141B] p-8 rounded-[4px] border border-slate-200/80 dark:border-white/10">
                  <div className="w-11 h-11 rounded-[4px] bg-slate-50 dark:bg-white/10 border border-slate-200/80 dark:border-white/10 text-slate-900 dark:text-white flex items-center justify-center mb-5">
                    <IconComp className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-xl font-display font-bold text-slate-950 dark:text-white mb-2.5">{card.title}</h2>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">{card.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="bg-white dark:bg-[#11141B] rounded-[4px] p-8 border border-slate-200/80 dark:border-white/10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              'Vendor-neutral multi-LLM routing',
              'Latency & load benchmarking via PerfScale™',
              'RAG faithfulness checks via AgentGuard™',
              'Private VPC / air-gapped deployment support',
              'Version-controlled prompts & tool schemas',
              'Ongoing SLA monitoring & token optimization',
            ].map((point) => (
              <div key={point} className="flex items-start gap-2.5 p-4 rounded-[4px] bg-[#FAFAF9] dark:bg-white/[0.03] border border-slate-200/60 dark:border-white/10">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-sm font-medium text-slate-800 dark:text-slate-200">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </div>
  );
}

export default AIIntegrationServicesPage;
