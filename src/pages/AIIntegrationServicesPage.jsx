import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Cpu, Cloud, Database, Lock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO, buildCanonicalUrl } from '@/components/SEO';

export function AIIntegrationServicesPage() {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Enterprise AI Integration Services',
    serviceType: 'AI & LLM Systems Integration',
    provider: {
      '@type': 'Organization',
      name: 'Kritin Tech',
      url: 'https://kritintech.com',
    },
    description:
      'Connect OpenAI, Anthropic Claude, Google Gemini, and Meta Llama securely into your existing enterprise SaaS, ERP, CRM, and cloud infrastructure.',
    url: buildCanonicalUrl('/ai-integration-services'),
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <SEO
        title="Enterprise AI Integration Services | OpenAI, Claude, Gemini & Cloud | Kritin Tech"
        description="Seamlessly integrate LLMs, vector search, and AI copilots into your existing software stack with enterprise security, low latency, and rigorous QA validation."
        path="/ai-integration-services"
        schema={serviceSchema}
      />

      <section className="relative bg-brand-wash text-white py-24 md:py-32 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.5] pointer-events-none" aria-hidden="true" />
        <div className="container relative z-10 mx-auto max-w-4xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="eyebrow mb-5 justify-center text-blue-300"
          >
            Enterprise Systems Integration
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6"
          >
            AI Integration Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="text-xl text-slate-300 mb-10 leading-relaxed"
          >
            Bridge the gap between foundational AI models and your production databases, APIs, and legacy platforms—with zero data leakage and sub-second latency.
          </motion.p>
          <Button
            asChild
            size="lg"
            className="bg-primary text-white hover:bg-primary/90 font-bold rounded-xl px-8 py-6 h-auto text-base"
          >
            <Link to="/project-analysis">
              Request an AI Integration Architecture Review
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      <section className="container mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {[
            {
              icon: Cpu,
              title: 'Multi-Model LLM Gateway Integration',
              desc: 'Unified routing across OpenAI, Anthropic Claude, Google Gemini, AWS Bedrock, and Azure OpenAI with automatic fallback, token caching, and cost controls.',
            },
            {
              icon: Database,
              title: 'Enterprise RAG & Vector Data Pipelines',
              desc: 'Real-time ingestion, chunking, embedding, and hybrid semantic search connected to PostgreSQL pgvector, Pinecone, Snowflake, and SharePoint.',
            },
            {
              icon: Cloud,
              title: 'CRM, ERP & Ticketing Connectors',
              desc: 'Bi-directional API integration with Salesforce, ServiceNow, Jira, SAP, HubSpot, and custom internal GraphQL/REST microservices.',
            },
            {
              icon: Lock,
              title: 'PII Redaction & Compliance Guardrails',
              desc: 'Zero-data-retention (ZDR) endpoints, automated PII masking, RBAC document filtering, and continuous AgentGuard™ security auditing.',
            },
          ].map((card) => {
            const IconComp = card.icon;
            return (
              <div
                key={card.title}
                className="bg-white p-8 md:p-10 rounded-3xl border border-slate-200 shadow-premium"
              >
                <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                  <IconComp className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-3">{card.title}</h2>
                <p className="text-slate-600 leading-relaxed">{card.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-3xl p-8 md:p-12 border border-slate-200 shadow-sm">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6">
            Why Enterprises Choose Kritin Tech for AI Integration
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'Vendor-neutral multi-LLM routing (avoid single-provider lock-in)',
              'Built-in load & latency benchmarking via PerfScale™',
              'Automated RAG faithfulness & hallucination testing via AgentGuard™',
              'Private VPC / on-premise deployment for regulated data',
              'Full CI/CD prompt & schema version control',
              'Dedicated post-launch SLA monitoring & cost optimization',
            ].map((point) => (
              <div key={point} className="flex items-start gap-3 p-4 bg-slate-50 rounded-2xl">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-sm font-semibold text-slate-800">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default AIIntegrationServicesPage;
