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
    <div className="min-h-screen bg-white dark:bg-black">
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

      <section className="py-16 md:py-24 bg-[#F5F5F7] dark:bg-[#0D0D10] border-b border-black/[0.06] dark:border-white/[0.08]">
        <div className="container mx-auto px-6 space-y-8">
          <div className="apple-card p-6 sm:p-10">
            <ContextPipelineDiagram />
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {[
              { icon: Cpu, title: 'Multi-Model LLM Gateway', desc: 'Unified routing across OpenAI, Claude, Gemini, Bedrock, and Azure OpenAI with fallbacks, caching, and budget guardrails.' },
              { icon: Database, title: 'Hybrid RAG & Vector Pipelines', desc: 'Ingestion, chunking, embedding, and hybrid search connected to pgvector, Qdrant, Snowflake, and SharePoint.' },
              { icon: Cloud, title: 'CRM, ERP & MCP Connectors', desc: 'Typed Model Context Protocol (MCP) tools linking Salesforce, ServiceNow, Jira, SAP, and internal REST/GraphQL APIs.' },
              { icon: Lock, title: 'PII Redaction & Governance', desc: 'Zero-data-retention routes, automated PII masking, RBAC filtering, and continuous AgentGuard™ verification.' },
            ].map((card) => {
              const IconComp = card.icon;
              return (
                <div key={card.title} className="apple-card apple-card-hover p-8">
                  <div className="w-10 h-10 rounded-xl bg-[#0071E3]/[0.08] dark:bg-[#2997FF]/[0.14] text-[#0066CC] dark:text-[#2997FF] flex items-center justify-center mb-5">
                    <IconComp className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-xl font-display font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] mb-2.5">{card.title}</h2>
                  <p className="text-sm sm:text-base text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed mb-0">{card.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="apple-card p-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              'Vendor-neutral multi-LLM routing',
              'Latency & load benchmarking via PerfScale™',
              'RAG faithfulness checks via AgentGuard™',
              'Private VPC / air-gapped deployment support',
              'Version-controlled prompts & tool schemas',
              'Ongoing SLA monitoring & token optimization',
            ].map((point) => (
              <div key={point} className="flex items-start gap-2.5 p-4 rounded-xl bg-[#F5F5F7] dark:bg-white/[0.04] border border-black/[0.05] dark:border-white/[0.08]">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-sm font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">{point}</span>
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
