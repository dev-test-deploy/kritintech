import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowRight, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAnalytics } from '@/utils/analytics';
import { BrandLogo } from '@/components/BrandLogo';
import { ThemeToggle, useColorScheme } from '@/components/site/ThemeToggle';

const MEGA_MENUS = {
  services: {
    parentPath: '/services',
    columns: [
      {
        heading: 'Development & AI Engineering',
        items: [
          { title: 'Scalable & Durable AI Agents', desc: 'Crash-safe, zero-trust enterprise workflows', path: '/services/durable-ai-agents' },
          { title: 'Software & Cloud Development', desc: 'Full-stack web, APIs & AI-native apps', path: '/services/software-development' },
          { title: 'AI Assurance & Governance', desc: 'ISO 42001, EU AI Act & red-teaming', path: '/services/ai-assurance' },
          { title: 'Harness Engineering', desc: 'Eval sandboxes & CI/CD release gates', path: '/services/harness-engineering' },
          { title: 'Context & Ontology Engineering', desc: 'Hybrid RAG, MCP & Neo4j GraphRAG', path: '/services/context-engineering' },
        ],
      },
      {
        heading: 'Quality Engineering & Security',
        items: [
          { title: 'AI & Security Testing', desc: 'OWASP LLM, DevSecOps & API fuzzing', path: '/services/ai-security-testing' },
          { title: 'Agentic AI Testing', desc: 'Multi-turn trajectory & safety evals', path: '/services/agentic-ai-testing' },
          { title: 'Test Automation', desc: 'Self-healing Playwright, Cypress & Appium', path: '/services/test-automation' },
          { title: 'OTT & Smart TV Testing', desc: 'VMAF, ABR, DRM & SSAI on real TVs', path: '/services/ott-testing' },
          { title: 'Mobile, Load & WCAG Labs', desc: '2,000+ physical devices, load & WCAG 2.2', path: '/services/mobile-testing' },
        ],
      },
    ],
    footer: { label: 'Browse all 17 services', path: '/services' },
  },
  solutions: {
    parentPath: '/agentic-ai-solutions',
    columns: [
      {
        heading: 'AI Delivery & Industries',
        items: [
          { title: 'Agentic AI Solutions', desc: 'End-to-end production multi-agent systems', path: '/agentic-ai-solutions' },
          { title: 'AI Process Automation', desc: 'Automate high-volume enterprise workflows', path: '/ai-automation' },
          { title: 'AI Integration Services', desc: 'Connect OpenAI, Claude & Gemini safely', path: '/ai-integration-services' },
          { title: 'Industries We Serve', desc: 'FinTech, OTT, Healthcare, SaaS & IoT', path: '/industries' },
        ],
      },
      {
        heading: 'Proprietary Accelerators',
        items: [
          { title: 'AutoMagiQ™', desc: 'Self-healing web, mobile & API automation', path: '/products/automagiq' },
          { title: 'StreamAssure™', desc: 'Living-room OTT playback & QoE suite', path: '/products/streamassure' },
          { title: 'AgentGuard™', desc: 'AI agent eval harness & red-teaming', path: '/products/agentguard' },
          { title: 'PerfScale™', desc: 'Multi-region load & chaos engineering', path: '/products/perfscale' },
          { title: 'QACentral™', desc: 'Unified release-readiness intelligence', path: '/products/qacentral' },
        ],
      },
    ],
    footer: { label: 'Explore all platforms & licensing', path: '/products' },
  },
};

const SIMPLE_MENUS = {
  work: {
    parentPath: '/case-studies',
    items: [
      { title: 'Client Case Studies', desc: 'Challenge, approach & measured outcomes', path: '/case-studies' },
      { title: 'Testing & QA Benchmarks', desc: 'Technical benchmarks across regulated stacks', path: '/testing-case-studies' },
      { title: 'Client Feedback (NDA)', desc: 'Verified executive outcomes & quotes', path: '/testimonials' },
      { title: 'How We Engage', desc: 'Audit, embedded pod & managed SLAs', path: '/how-we-engage' },
    ],
  },
  insights: {
    parentPath: '/blog',
    items: [
      { title: 'Engineering Blog & Guides', desc: 'Deep dives on AI assurance & QA', path: '/blog' },
      { title: 'QA Automation ROI Calculator', desc: 'Model savings across team & cadence', path: '/roi-calculator' },
      { title: 'QE Maturity Assessment', desc: 'Benchmark your quality engineering', path: '/resources/qe-maturity-assessment' },
      { title: 'OTT Streaming QA Checklist', desc: '25-point pre-launch verification guide', path: '/resources/ott-testing-checklist' },
      { title: 'Resources Hub', desc: 'All playbooks, checklists & tools', path: '/resources' },
    ],
  },
  company: {
    parentPath: '/about',
    items: [
      { title: 'About Kritin Tech', desc: 'Mission, governance & engineering centers', path: '/about' },
      { title: 'Pricing & Engagement Models', desc: 'Transparent tiers & retainer structures', path: '/pricing' },
      { title: 'Service Pricing Matrix', desc: 'Scope-by-scope investment guidance', path: '/services-and-engagement-pricing' },
      { title: 'Contact Us', desc: 'Project brief or 30-min call scheduler', path: '/contact' },
    ],
  },
};

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const { trackEvent } = useAnalytics();
  const location = useLocation();
  const { isDark } = useColorScheme();

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setActiveDropdown(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (label, category = 'Navigation') => {
    trackEvent('nav_click', category, label);
    setMobileOpen(false);
    setActiveDropdown(null);
  };

  const toggleSection = (key) => {
    setActiveDropdown((prev) => (prev === key ? null : key));
  };

  const siteNavSchema = {
    '@context': 'https://schema.org',
    '@type': 'SiteNavigationElement',
    name: ['Services', 'Solutions', 'Work', 'Insights', 'Company'],
    url: [
      'https://kritintech.com/services',
      'https://kritintech.com/agentic-ai-solutions',
      'https://kritintech.com/case-studies',
      'https://kritintech.com/blog',
      'https://kritintech.com/about',
    ],
  };

  const renderMegaItem = (label, key) => {
    const menu = MEGA_MENUS[key];
    const open = activeDropdown === key;
    return (
      <li
        className="relative h-full flex items-center"
        onMouseEnter={() => setActiveDropdown(key)}
        onMouseLeave={() => setActiveDropdown(null)}
      >
        <Link
          to={menu.parentPath}
          onClick={() => handleNavClick(label, 'Nav Parent')}
          aria-haspopup="true"
          aria-expanded={open}
          className="flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white font-medium py-2 whitespace-nowrap transition-colors"
        >
          <span>{label}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform duration-200 ${
              open ? 'rotate-180 text-slate-950 dark:text-white' : 'text-slate-400'
            }`}
            aria-hidden="true"
          />
        </Link>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.16 }}
              className="absolute top-full left-0 w-[37rem] bg-white/95 dark:bg-[#161617]/95 backdrop-blur-xl border border-black/[0.08] dark:border-white/[0.12] rounded-2xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.14)] p-5 z-50 mt-1"
              role="menu"
            >
              <div className="grid grid-cols-2 gap-6">
                {menu.columns.map((col) => (
                  <div key={col.heading}>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400 px-3 mb-2">
                      {col.heading}
                    </p>
                    <ul className="space-y-0.5">
                      {col.items.map((item) => (
                        <li key={item.path} role="none">
                          <Link
                            role="menuitem"
                            to={item.path}
                            onClick={() => handleNavClick(item.title, `Mega ${label}`)}
                            className="block rounded-xl px-3 py-2.5 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group"
                          >
                            <span className="block text-sm font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors">
                              {item.title}
                            </span>
                            <span className="block text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                              {item.desc}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              {menu.footer && (
                <div className="mt-4 pt-3.5 border-t border-slate-100 dark:border-white/10 px-3 flex items-center justify-between">
                  <Link
                    to={menu.footer.path}
                    onClick={() => handleNavClick(menu.footer.label, `Mega ${label}`)}
                    className="inline-flex items-center text-xs font-semibold text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-sky-400 transition-colors"
                  >
                    {menu.footer.label}
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/contact#book"
                    onClick={() => handleNavClick('Book a Consultation', `Mega ${label}`)}
                    className="text-xs font-medium text-blue-600 dark:text-sky-400 hover:underline"
                  >
                    Book a 30-min call →
                  </Link>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </li>
    );
  };

  const renderSimpleItem = (label, key) => {
    const menu = SIMPLE_MENUS[key];
    const open = activeDropdown === key;
    return (
      <li
        className="relative h-full flex items-center"
        onMouseEnter={() => setActiveDropdown(key)}
        onMouseLeave={() => setActiveDropdown(null)}
      >
        <Link
          to={menu.parentPath}
          onClick={() => handleNavClick(label, 'Nav Parent')}
          aria-haspopup="true"
          aria-expanded={open}
          className="flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white font-medium py-2 whitespace-nowrap transition-colors"
        >
          <span>{label}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform duration-200 ${
              open ? 'rotate-180 text-slate-950 dark:text-white' : 'text-slate-400'
            }`}
            aria-hidden="true"
          />
        </Link>

        <AnimatePresence>
          {open && (
            <motion.ul
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.16 }}
              className="absolute top-full left-0 w-72 bg-white/95 dark:bg-[#161617]/95 backdrop-blur-xl border border-black/[0.08] dark:border-white/[0.12] rounded-2xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.14)] p-2 z-50 mt-1"
              role="menu"
            >
              {menu.items.map((item) => (
                <li key={item.path} role="none">
                  <Link
                    role="menuitem"
                    to={item.path}
                    onClick={() => handleNavClick(item.title, `Dropdown ${label}`)}
                    className="block rounded-xl px-3.5 py-2.5 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group"
                  >
                    <span className="block text-sm font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-sky-400">
                      {item.title}
                    </span>
                    <span className="block text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {item.desc}
                    </span>
                  </Link>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </li>
    );
  };

  const renderMobileGroup = (label, key, columns, footer = null) => {
    const isOpen = activeDropdown === key;
    return (
      <div className="border-b border-slate-100 dark:border-white/10">
        <button
          type="button"
          onClick={() => toggleSection(key)}
          aria-expanded={isOpen}
          className="flex justify-between items-center w-full text-base font-semibold text-slate-900 dark:text-white py-3.5 min-h-[44px]"
        >
          <span>{label}</span>
          <ChevronDown
            className={`w-5 h-5 text-slate-400 transition-transform duration-200 ${
              isOpen ? 'rotate-180 text-slate-950 dark:text-white' : ''
            }`}
            aria-hidden="true"
          />
        </button>
        {isOpen && (
          <div className="pb-4 pl-3 space-y-4">
            {columns.map((col) => (
              <div key={col.heading || 'default'}>
                {col.heading && (
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400 mb-2">
                    {col.heading}
                  </p>
                )}
                <ul className="space-y-1 border-l border-slate-200 dark:border-white/10 pl-3">
                  {col.items.map((item) => (
                    <li key={item.path}>
                      <Link
                        to={item.path}
                        onClick={() => handleNavClick(item.title, 'Mobile Nav')}
                        className="flex flex-col py-2 min-h-[44px] justify-center"
                      >
                        <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                          {item.title}
                        </span>
                        {item.desc && (
                          <span className="text-xs text-slate-500 dark:text-slate-400">{item.desc}</span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {footer && (
              <Link
                to={footer.path}
                onClick={() => handleNavClick(footer.label, 'Mobile Nav')}
                className="inline-flex items-center text-sm font-semibold text-blue-600 dark:text-sky-400 py-2 min-h-[44px]"
              >
                {footer.label} <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
              </Link>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(siteNavSchema)}</script>
      </Helmet>

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-slate-950 focus:text-white focus:px-4 focus:py-2 focus:rounded-full focus:shadow-lg"
      >
        Skip to main content
      </a>

      <header
        className={`fixed top-0 inset-x-0 border-b border-black/[0.06] dark:border-white/[0.08] z-50 transition-colors ${
          mobileOpen
            ? 'bg-white dark:bg-black'
            : 'apple-glass'
        }`}
        role="banner"
      >
        <div className="container mx-auto px-4 xl:px-6 relative">
          <div className="flex items-center justify-between gap-4 h-16 md:h-[4.5rem]">
            <Link
              to="/"
              className="flex items-center shrink-0 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 rounded-lg"
              onClick={() => handleNavClick('Logo')}
              aria-label="Kritin Tech Home"
            >
              <BrandLogo variant={isDark ? 'dark' : 'light'} size="md" />
            </Link>

            <nav className="hidden lg:flex items-center h-full" aria-label="Primary Navigation">
              <ul className="flex items-center space-x-6 xl:space-x-8 text-[14.5px] h-full">
                {renderMegaItem('Services', 'services')}
                {renderMegaItem('Solutions', 'solutions')}
                {renderSimpleItem('Work', 'work')}
                {renderSimpleItem('Insights', 'insights')}
                {renderSimpleItem('Company', 'company')}
              </ul>
            </nav>

            <div className="hidden lg:flex items-center space-x-2.5 shrink-0">
              <ThemeToggle />
              <Button asChild size="sm" className="min-h-[2.5rem] px-4 text-sm whitespace-nowrap">
                <Link to="/contact#book" onClick={() => trackEvent('cta_click', 'Header', 'Speak with an engineer')}>
                  Speak with an engineer
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5" aria-hidden="true" />
                </Link>
              </Button>
            </div>

            <div className="flex lg:hidden items-center gap-2">
              <ThemeToggle />
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="p-2 min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white transition-colors rounded-full focus:outline-none focus:ring-2 focus:ring-blue-600"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? (
                  <X className="w-6 h-6" aria-hidden="true" />
                ) : (
                  <Menu className="w-6 h-6" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="lg:hidden fixed inset-x-0 top-16 md:top-[4.5rem] bottom-0 z-40 bg-white dark:bg-black border-t border-black/[0.06] dark:border-white/[0.08] overflow-y-auto overscroll-contain shadow-2xl"
          >
            <nav className="container mx-auto flex flex-col px-6 py-4 pb-16" aria-label="Mobile Navigation">
              {renderMobileGroup('Services', 'mob-services', MEGA_MENUS.services.columns, MEGA_MENUS.services.footer)}
              {renderMobileGroup('Solutions & Accelerators', 'mob-solutions', MEGA_MENUS.solutions.columns, MEGA_MENUS.solutions.footer)}
              {renderMobileGroup('Work', 'mob-work', [{ heading: '', items: SIMPLE_MENUS.work.items }])}
              {renderMobileGroup('Insights', 'mob-insights', [{ heading: '', items: SIMPLE_MENUS.insights.items }])}
              {renderMobileGroup('Company', 'mob-company', [{ heading: '', items: SIMPLE_MENUS.company.items }])}

              <div className="pt-6 flex flex-col gap-3">
                <Button asChild size="lg" className="w-full">
                  <Link to="/contact#book" onClick={() => setMobileOpen(false)}>
                    Speak with an engineer
                    <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="w-full">
                  <Link to="/roi-calculator" onClick={() => setMobileOpen(false)}>
                    QA Automation ROI Calculator
                  </Link>
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
