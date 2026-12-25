import React from 'react';
import { SEO } from '@/components/SEO';

export function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-alabaster py-16 px-6">
      <SEO
        title="Privacy Policy | Data Protection & Security | Kritin Tech"
        description="Read Kritin Tech’s Privacy Policy detailing how we collect, protect, and process enterprise and visitor data in compliance with GDPR, CCPA, and SOC 2."
        path="/privacy-policy"
      />

      <div className="container mx-auto max-w-4xl bg-white dark:bg-[#11141B] rounded-3xl shadow-soft border border-slate-200/80 dark:border-white/10 p-8 md:p-14 prose-article">
        <span className="eyebrow mb-3">Legal &amp; Compliance</span>
        <h1 className="text-3xl md:text-4xl font-display font-extrabold text-slate-950 dark:text-white mb-2">Privacy Policy</h1>
        <p className="text-sm text-slate-500 mb-8">Last Updated: October 19, 2026</p>

        <h2>1. Introduction</h2>
        <p>
          Kritin Tech (“we,” “our,” or “us”) respects your privacy and is committed to protecting the personal and enterprise information you share with us through <strong>kritintech.com</strong> and our proprietary platforms (AutoMagiQ™, StreamAssure™, AgentGuard™, PerfScale™, and QACentral™).
        </p>

        <h2>2. Information We Collect</h2>
        <ul>
          <li>
            <strong>Contact &amp; Assessment Data:</strong> Name, work email address, phone number, company name, and project scope details submitted via our Contact, Project Analysis, ROI Calculator, or Resource forms.
          </li>
          <li>
            <strong>Technical &amp; Usage Telemetry:</strong> Anonymized browser type, device category, referring pages, and Core Web Vitals performance metrics used to improve site reliability.
          </li>
        </ul>

        <h2>3. How We Use Your Information</h2>
        <p>We process your information strictly to:</p>
        <ul>
          <li>Respond to your Quality Engineering and Agentic AI consultation requests;</li>
          <li>Deliver requested ROI reports, maturity diagnostics, and technical checklists;</li>
          <li>Maintain the security, availability, and performance of our platforms;</li>
          <li>Comply with applicable legal, regulatory, and audit obligations.</li>
        </ul>

        <h2>4. Enterprise Data Security &amp; Zero AI Training</h2>
        <p>
          Kritin Tech never sells personal data to third parties. Client codebases, test telemetry, and enterprise prompts evaluated within AgentGuard™ or AutoMagiQ™ are isolated within encrypted tenant environments and are <strong>never</strong> used to train public foundational models.
        </p>

        <h2>5. Your Privacy Rights (GDPR &amp; CCPA)</h2>
        <p>
          You have the right to request access to, correction of, or deletion of your personal data at any time. To exercise these rights, contact our Data Protection Officer at{' '}
          <a href="mailto:privacy@kritintech.com" className="text-primary font-semibold hover:underline">
            privacy@kritintech.com
          </a>{' '}
          or{' '}
          <a href="mailto:sales@kritintech.com" className="text-primary font-semibold hover:underline">
            sales@kritintech.com
          </a>
          .
        </p>
      </div>
    </div>
  );
}

export default PrivacyPolicyPage;
