import React from 'react';
import { SEO } from '@/components/SEO';

export function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-alabaster py-16 px-6">
      <SEO
        title="Terms of Service | Enterprise Agreement | Kritin Tech"
        description="Review the Terms of Service governing the use of Kritin Tech’s website, Quality Engineering consulting services, and AI testing platforms."
        path="/terms-of-service"
      />

      <div className="container mx-auto max-w-4xl bg-white dark:bg-[#11141B] rounded-3xl shadow-soft border border-slate-200/80 dark:border-white/10 p-8 md:p-14 prose-article">
        <span className="eyebrow mb-3">Legal Terms</span>
        <h1 className="text-3xl md:text-4xl font-display font-extrabold text-slate-950 dark:text-white mb-2">Terms of Service</h1>
        <p className="text-sm text-slate-500 mb-8">Last Updated: October 19, 2026</p>

        <h2>1. Acceptance of Terms</h2>
        <p>
          By accessing or using <strong>kritintech.com</strong> or engaging Kritin Tech for Quality Engineering, Test Automation, or Agentic AI services, you agree to be bound by these Terms of Service and all applicable laws.
        </p>

        <h2>2. Services &amp; Enterprise Master Services Agreements (MSA)</h2>
        <p>
          Specific consulting deliverables, SLAs, dedicated squad staffing, and platform subscriptions (AutoMagiQ™, StreamAssure™, AgentGuard™, PerfScale™, QACentral™) are governed by the executed Master Services Agreement (MSA) and Statement of Work (SOW) between Kritin Tech and the client organization.
        </p>

        <h2>3. Intellectual Property Rights</h2>
        <ul>
          <li>
            <strong>Client IP:</strong> Clients retain 100% ownership of their application source code, business data, and custom test suites authored specifically under a paid SOW.
          </li>
          <li>
            <strong>Kritin Tech Platform IP:</strong> Kritin Tech retains all rights, title, and interest in its pre-existing proprietary platforms, trademarks, and website content.
          </li>
        </ul>

        <h2>4. Confidentiality &amp; Security</h2>
        <p>
          Both parties agree to maintain strict confidentiality regarding proprietary technical architectures, security audit findings, and pricing structures disclosed during assessments or engagements.
        </p>

        <h2>5. Contact Information</h2>
        <p>
          For legal inquiries or Master Services Agreement documentation, please contact{' '}
          <a href="mailto:legal@kritintech.com" className="text-primary font-semibold hover:underline">
            legal@kritintech.com
          </a>{' '}
          or call +1 (925) 968-5244.
        </p>
      </div>
    </div>
  );
}

export default TermsOfServicePage;
