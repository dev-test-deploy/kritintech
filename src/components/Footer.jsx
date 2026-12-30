import React, { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Send, Linkedin, Twitter, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';
import { useAnalytics } from '@/utils/analytics';
import { sanitizeInput, validateEmail, checkRateLimit } from '@/utils/security';
import { emailService } from '@/services/emailService';
import { BrandLogo } from '@/components/BrandLogo';
import { useColorScheme } from '@/components/site/ThemeToggle';

export function Footer() {
  const { toast } = useToast();
  const { isDark } = useColorScheme();
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { trackEvent, trackConversion } = useAnalytics();

  const handleLinkClick = useCallback(
    (label) => {
      trackEvent('footer_link_click', 'Footer', label);
    },
    [trackEvent]
  );

  const handleSocialClick = useCallback(
    (network) => {
      trackEvent('external_link_click', 'Footer Social', network);
    },
    [trackEvent]
  );

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    trackEvent('form_submit_attempt', 'Newsletter', 'Footer Subscription');
    const cleanEmail = sanitizeInput(email.trim());

    if (!validateEmail(cleanEmail)) {
      trackEvent('form_submit_error', 'Newsletter', 'Invalid Email');
      toast({
        title: 'Invalid Email Address',
        description: 'Please enter a valid work or personal email address.',
        variant: 'destructive',
      });
      return;
    }

    try {
      checkRateLimit('footer_newsletter', 3, 60000);
    } catch {
      toast({
        title: 'Rate Limit Exceeded',
        description: 'You have requested too many subscriptions. Please try again in a minute.',
        variant: 'destructive',
      });
      return;
    }

    setSubmitting(true);
    try {
      await emailService.sendNewsletterSubscription(cleanEmail, 'Footer Newsletter');
      trackConversion('newsletter_signup', { source: 'Footer' });
      toast({
        title: 'Subscribed Successfully!',
        description: 'Thank you for subscribing to Kritin Tech’s Quality Engineering & AI insights.',
      });
      setEmail('');
    } catch {
      toast({
        title: 'Subscription Error',
        description: 'Unable to process your request right now. Please try again shortly.',
        variant: 'destructive',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="bg-[#F5F5F7] dark:bg-black text-[#6E6E73] dark:text-[#A1A1A6] py-16 md:py-20 border-t border-black/[0.06] dark:border-white/[0.08] transition-colors" role="contentinfo">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Column 1: QA & AI Services */}
          <nav aria-label="Footer Services Navigation">
            <span className="block text-xs font-mono uppercase tracking-[0.14em] text-[#111317] dark:text-slate-300 mb-5">QA &amp; AI Services</span>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/services/test-automation"
                  onClick={() => handleLinkClick('Test Automation')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  Test Automation
                </Link>
              </li>
              <li>
                <Link
                  to="/services/ott-testing"
                  onClick={() => handleLinkClick('OTT Platform Testing')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  OTT Platform Testing
                </Link>
              </li>
              <li>
                <Link
                  to="/services/mobile-testing"
                  onClick={() => handleLinkClick('Mobile Testing')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  Mobile App Testing
                </Link>
              </li>
              <li>
                <Link
                  to="/services/device-testing"
                  onClick={() => handleLinkClick('Device & Firmware Testing')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  Device &amp; Firmware Testing
                </Link>
              </li>
              <li>
                <Link
                  to="/services/cloud-testing"
                  onClick={() => handleLinkClick('Cloud Testing')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  Cloud Testing
                </Link>
              </li>
              <li>
                <Link
                  to="/services/ai-security-testing"
                  onClick={() => handleLinkClick('AI & Security Testing')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  AI &amp; Security Testing
                </Link>
              </li>
              <li>
                <Link
                  to="/services/agentic-ai-testing"
                  onClick={() => handleLinkClick('Agentic AI Testing')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  Agentic AI Testing
                </Link>
              </li>
              <li>
                <Link
                  to="/services/performance-testing"
                  onClick={() => handleLinkClick('Performance Testing')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  Performance &amp; Load Testing
                </Link>
              </li>
              <li>
                <Link
                  to="/services/accessibility-testing"
                  onClick={() => handleLinkClick('Accessibility Testing')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  Accessibility Testing (WCAG)
                </Link>
              </li>
            </ul>
          </nav>

          {/* Column 2: AI Products & Solutions */}
          <nav aria-label="Footer Products and AI Solutions Navigation">
            <span className="block text-xs font-mono uppercase tracking-[0.14em] text-[#111317] dark:text-slate-300 mb-5">AI Testing Products</span>
            <ul className="space-y-2.5 text-sm mb-7">
              <li>
                <Link
                  to="/products/automagiq"
                  onClick={() => handleLinkClick('AutoMagiQ Solutions')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  AutoMagiQ™ Automation
                </Link>
              </li>
              <li>
                <Link
                  to="/products/streamassure"
                  onClick={() => handleLinkClick('StreamAssure Testing')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  StreamAssure™ OTT Suite
                </Link>
              </li>
              <li>
                <Link
                  to="/products/agentguard"
                  onClick={() => handleLinkClick('AgentGuard AI Safety')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  AgentGuard™ AI Validation
                </Link>
              </li>
              <li>
                <Link
                  to="/products/perfscale"
                  onClick={() => handleLinkClick('PerfScale Load Testing')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  PerfScale™ Load &amp; Chaos
                </Link>
              </li>
              <li>
                <Link
                  to="/products/qacentral"
                  onClick={() => handleLinkClick('QACentral Platform')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  QACentral™ Intelligence
                </Link>
              </li>
            </ul>

            <span className="block text-xs font-mono uppercase tracking-[0.14em] text-[#111317] dark:text-slate-300 mb-4">AI &amp; Development</span>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/services/durable-ai-agents"
                  onClick={() => handleLinkClick('Scalable & Durable AI Agents')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  Scalable &amp; Durable AI Agents
                </Link>
              </li>
              <li>
                <Link
                  to="/services/software-development"
                  onClick={() => handleLinkClick('Software & Cloud Development')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  Software &amp; Cloud Development
                </Link>
              </li>
              <li>
                <Link
                  to="/services/ai-assurance"
                  onClick={() => handleLinkClick('AI Assurance')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  AI Assurance &amp; Governance
                </Link>
              </li>
              <li>
                <Link
                  to="/services/harness-engineering"
                  onClick={() => handleLinkClick('Harness Engineering')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  Harness Engineering
                </Link>
              </li>
              <li>
                <Link
                  to="/services/context-engineering"
                  onClick={() => handleLinkClick('Context Engineering')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  Context Engineering &amp; RAG
                </Link>
              </li>
              <li>
                <Link
                  to="/services/ontology-engineering"
                  onClick={() => handleLinkClick('Ontology Creation')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  Ontology Creation
                </Link>
              </li>
              <li>
                <Link
                  to="/agentic-ai-solutions"
                  onClick={() => handleLinkClick('Agentic AI Solutions')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  Agentic AI Solutions
                </Link>
              </li>
              <li>
                <Link
                  to="/ai-automation"
                  onClick={() => handleLinkClick('AI Automation')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  AI Process Automation
                </Link>
              </li>
              <li>
                <Link
                  to="/ai-integration-services"
                  onClick={() => handleLinkClick('AI Integration Services')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  AI Integration Services
                </Link>
              </li>
            </ul>
          </nav>

          {/* Column 3: Resources, Tools & Industries */}
          <nav aria-label="Footer Resources and Industries Navigation">
            <span className="block text-xs font-mono uppercase tracking-[0.14em] text-[#111317] dark:text-slate-300 mb-5">Resources &amp; Tools</span>
            <ul className="space-y-2.5 text-sm mb-7">
              <li>
                <Link
                  to="/roi-calculator"
                  onClick={() => handleLinkClick('ROI Calculator')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors font-medium text-blue-700 dark:text-sky-300 inline-block py-1"
                >
                  QA Automation ROI Calculator
                </Link>
              </li>
              <li>
                <Link
                  to="/resources/qe-maturity-assessment"
                  onClick={() => handleLinkClick('QE Maturity Quiz')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  QE Maturity Assessment Quiz
                </Link>
              </li>
              <li>
                <Link
                  to="/resources/ott-testing-checklist"
                  onClick={() => handleLinkClick('OTT Checklist')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  OTT Streaming QA Checklist
                </Link>
              </li>
              <li>
                <Link
                  to="/case-studies"
                  onClick={() => handleLinkClick('Client Case Studies')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  Client Case Studies
                </Link>
              </li>
              <li>
                <Link
                  to="/testing-case-studies"
                  onClick={() => handleLinkClick('Testing Case Studies')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  Testing &amp; QA Benchmarks
                </Link>
              </li>
              <li>
                <Link
                  to="/blog"
                  onClick={() => handleLinkClick('Tech Blog & Insights')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  Engineering Blog &amp; Guides
                </Link>
              </li>
            </ul>

            <span className="block text-xs font-mono uppercase tracking-[0.14em] text-[#111317] dark:text-slate-300 mb-4">Key Industries</span>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/industries/ott-media"
                  onClick={() => handleLinkClick('OTT & Media Tech')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  OTT &amp; Media Streaming
                </Link>
              </li>
              <li>
                <Link
                  to="/industries/fintech"
                  onClick={() => handleLinkClick('FinTech Innovation')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  FinTech &amp; Digital Banking
                </Link>
              </li>
              <li>
                <Link
                  to="/industries/healthcare"
                  onClick={() => handleLinkClick('Healthcare IT')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  Healthcare &amp; Telehealth
                </Link>
              </li>
              <li>
                <Link
                  to="/industries/iot-devices"
                  onClick={() => handleLinkClick('IoT & Devices')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  IoT &amp; Connected Hardware
                </Link>
              </li>
            </ul>
          </nav>

          {/* Column 4: Company & Engagement */}
          <nav aria-label="Footer Company Navigation">
            <span className="block text-xs font-mono uppercase tracking-[0.14em] text-[#111317] dark:text-slate-300 mb-5">Company &amp; Pricing</span>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/about"
                  onClick={() => handleLinkClick('About Us')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  About Kritin Tech
                </Link>
              </li>
              <li>
                <Link
                  to="/how-we-engage"
                  onClick={() => handleLinkClick('How We Engage')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  How We Engage
                </Link>
              </li>
              <li>
                <Link
                  to="/engagement-model-comparison"
                  onClick={() => handleLinkClick('Engagement Model Comparison')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  Engagement Model Matrix
                </Link>
              </li>
              <li>
                <Link
                  to="/pricing"
                  onClick={() => handleLinkClick('Pricing')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  Pricing &amp; Packages
                </Link>
              </li>
              <li>
                <Link
                  to="/services-and-engagement-pricing"
                  onClick={() => handleLinkClick('Services Pricing')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  Service-by-Service Pricing
                </Link>
              </li>
              <li>
                <Link
                  to="/testimonials"
                  onClick={() => handleLinkClick('Testimonials')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  Client Testimonials
                </Link>
              </li>
              <li>
                <Link
                  to="/project-analysis"
                  onClick={() => handleLinkClick('Free QE Assessment')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors font-medium text-blue-700 dark:text-sky-300 inline-block py-1"
                >
                  Free IT &amp; QE Assessment
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  onClick={() => handleLinkClick('Contact')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  Contact Sales
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy-policy"
                  onClick={() => handleLinkClick('Privacy Policy')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms-of-service"
                  onClick={() => handleLinkClick('Terms of Service')}
                  className="hover:text-[#111317] dark:hover:text-white transition-colors inline-block py-1"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </nav>

          {/* Column 5: Contact & Newsletter */}
          <div className="lg:col-span-1">
            <Link
              to="/"
              onClick={() => handleLinkClick('Homepage Logo')}
              className="inline-flex items-center mb-6 focus:outline-none focus:ring-2 focus:ring-primary rounded-lg"
              aria-label="Kritin Tech Home"
            >
              <BrandLogo variant={isDark ? 'dark' : 'light'} size="md" />
            </Link>

            <address className="space-y-3 text-sm mb-6 not-italic">
              <a
                href="tel:+19259685244"
                onClick={() => trackEvent('contact_click', 'Footer', 'Phone')}
                className="flex items-center hover:text-[#1D1D1F] dark:hover:text-white transition-colors"
                aria-label="Call Kritin Tech Support at +1 (925) 968-5244"
              >
                <Phone className="w-4 h-4 mr-2.5 text-[#0066CC] dark:text-[#2997FF] shrink-0" aria-hidden="true" />
                +1 (925) 968-5244
              </a>
              <a
                href="mailto:sales@kritintech.com"
                onClick={() => trackEvent('contact_click', 'Footer', 'Email Sales')}
                className="flex items-center hover:text-[#1D1D1F] dark:hover:text-white transition-colors"
                aria-label="Email Kritin Tech Sales Team at sales@kritintech.com"
              >
                <Mail className="w-4 h-4 mr-2.5 text-[#0066CC] dark:text-[#2997FF] shrink-0" aria-hidden="true" />
                sales@kritintech.com
              </a>
              <div className="flex items-start">
                <MapPin className="w-4 h-4 mr-2.5 text-primary mt-1 shrink-0" aria-hidden="true" />
                <span>Global HQ, Silicon Valley, CA</span>
              </div>
            </address>

            <form
              onSubmit={handleNewsletterSubmit}
              className="space-y-3"
              aria-label="Newsletter Subscription Form"
            >
              <label htmlFor="footer-email-input" className="block text-sm text-[#111317] dark:text-white font-semibold">
                Subscribe to QE &amp; AI Insights
              </label>
              <div className="flex gap-2">
                <Input
                  id="footer-email-input"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Work email address"
                  aria-label="Email address for newsletter"
                  required
                  maxLength={120}
                  disabled={submitting}
                  className="bg-white dark:bg-[#161617] border-black/10 dark:border-white/15 text-[#1D1D1F] dark:text-white placeholder:text-[#6E6E73] dark:placeholder:text-[#A1A1A6] rounded-xl"
                />
                <Button
                  type="submit"
                  size="icon"
                  disabled={submitting}
                  aria-label="Submit Newsletter Subscription"
                  className="shrink-0 h-11 w-11"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                </Button>
              </div>
            </form>

            <div className="flex space-x-3 mt-7">
              <a
                href="https://www.linkedin.com/company/kritintech"
                onClick={() => handleSocialClick('LinkedIn')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Kritin Tech on LinkedIn"
                className="w-9 h-9 rounded-full border border-black/10 dark:border-white/15 bg-white dark:bg-[#161617] text-[#1D1D1F] dark:text-white flex items-center justify-center hover:bg-[#1D1D1F] hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="https://twitter.com/kritintech"
                onClick={() => handleSocialClick('Twitter')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Kritin Tech on X (Twitter)"
                className="w-9 h-9 rounded-full border border-black/10 dark:border-white/15 bg-white dark:bg-[#161617] text-[#1D1D1F] dark:text-white flex items-center justify-center hover:bg-[#1D1D1F] hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
              >
                <Twitter className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="https://github.com/kritintech"
                onClick={() => handleSocialClick('GitHub')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Explore Kritin Tech on GitHub"
                className="w-9 h-9 rounded-full border border-black/10 dark:border-white/15 bg-white dark:bg-[#161617] text-[#1D1D1F] dark:text-white flex items-center justify-center hover:bg-[#1D1D1F] hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-black/[0.06] dark:border-white/[0.08] mt-14 pt-8 lg:pr-24 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#5A5A5F] dark:text-[#A1A1A6]">
          <p>© {new Date().getFullYear()} Kritin Tech. All rights reserved. Enterprise Quality Engineering &amp; Agentic AI.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-[#1D1D1F] dark:hover:text-white transition-colors inline-block py-1">
              Privacy Policy
            </Link>
            <Link to="/terms-of-service" className="hover:text-[#1D1D1F] dark:hover:text-white transition-colors inline-block py-1">
              Terms of Service
            </Link>
            <a href="/sitemap.xml" className="hover:text-[#1D1D1F] dark:hover:text-white transition-colors inline-block py-1">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
